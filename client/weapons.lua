-- Weapon attachment / tint NUI handlers

local function isMk2Weapon(weaponName)
    return type(weaponName) == 'string' and weaponName:find('_MK2', 1, true) ~= nil
end

local function getCurrentWeaponName()
    local ped = PlayerPedId()
    local _, weaponHash = GetCurrentPedWeapon(ped, true)
    if not weaponHash or weaponHash == `WEAPON_UNARMED` then
        return nil, nil
    end
    -- Resolve to uppercase name from catalogue when possible
    for name in pairs(WeaponComponents.List or {}) do
        if GetHashKey(name) == weaponHash then
            return name, weaponHash
        end
    end
    return nil, weaponHash
end

RegisterNUICallback('npwd_admin:getWeaponAttachments', function(data, cb)
    local allowed = lib.callback.await('npwd_admin:checkWeaponPerm', false, 'attachments')
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end

    local weaponName = data and data.weapon
    local ped = PlayerPedId()
    local weaponHash

    if weaponName and weaponName ~= '' then
        weaponHash = GetHashKey(weaponName)
        if not HasPedGotWeapon(ped, weaponHash, false) then
            GiveWeaponToPed(ped, weaponHash, 0, false, true)
        end
        SetCurrentPedWeapon(ped, weaponHash, true)
    else
        weaponName, weaponHash = getCurrentWeaponName()
    end

    if not weaponName or not weaponHash then
        cb({
            status = 'ok',
            data = {
                weapon = nil,
                components = {},
                tint = 0,
                tints = WeaponComponents.Tints or {},
                isMk2 = false,
            }
        })
        return
    end

    local catalogue = WeaponComponents.List[weaponName] or {}
    local components = {}
    for i = 1, #catalogue do
        local entry = catalogue[i]
        local compHash = GetHashKey(entry.hash)
        if DoesWeaponTakeWeaponComponent(weaponHash, compHash) then
            components[#components + 1] = {
                hash = entry.hash,
                label = entry.label,
                type = entry.type,
                equipped = HasPedGotWeaponComponent(ped, weaponHash, compHash),
            }
        end
    end

    local tintList = isMk2Weapon(weaponName) and (WeaponComponents.Mk2Tints or {}) or (WeaponComponents.Tints or {})
    local tint = GetPedWeaponTintIndex(ped, weaponHash) or 0

    cb({
        status = 'ok',
        data = {
            weapon = weaponName,
            components = components,
            tint = tint,
            tints = tintList,
            isMk2 = isMk2Weapon(weaponName),
        }
    })
end)

RegisterNUICallback('npwd_admin:setWeaponComponent', function(data, cb)
    local allowed = lib.callback.await('npwd_admin:checkWeaponPerm', false, 'attachments')
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end

    local weaponName = data and data.weapon
    local componentHashName = data and data.component
    local enable = data and data.enable ~= false
    if not weaponName or not componentHashName then
        cb({ status = 'error', msg = 'Missing data' })
        return
    end

    local ped = PlayerPedId()
    local weaponHash = GetHashKey(weaponName)
    local compHash = GetHashKey(componentHashName)

    if not DoesWeaponTakeWeaponComponent(weaponHash, compHash) then
        cb({ status = 'error', msg = 'Incompatible component' })
        return
    end

    if not HasPedGotWeapon(ped, weaponHash, false) then
        GiveWeaponToPed(ped, weaponHash, 50, false, true)
    end
    SetCurrentPedWeapon(ped, weaponHash, true)

    if enable then
        GiveWeaponComponentToPed(ped, weaponHash, compHash)
    else
        RemoveWeaponComponentFromPed(ped, weaponHash, compHash)
    end

    cb({ status = 'ok', equipped = enable })
end)

RegisterNUICallback('npwd_admin:setWeaponTint', function(data, cb)
    local allowed = lib.callback.await('npwd_admin:checkWeaponPerm', false, 'attachments')
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end

    local weaponName = data and data.weapon
    local tint = tonumber(data and data.tint)
    if not weaponName or tint == nil then
        cb({ status = 'error', msg = 'Missing data' })
        return
    end

    local ped = PlayerPedId()
    local weaponHash = GetHashKey(weaponName)
    if not HasPedGotWeapon(ped, weaponHash, false) then
        GiveWeaponToPed(ped, weaponHash, 50, false, true)
    end
    SetCurrentPedWeapon(ped, weaponHash, true)
    SetPedWeaponTintIndex(ped, weaponHash, tint)
    cb({ status = 'ok' })
end)
