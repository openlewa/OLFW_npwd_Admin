-- ─── State ────────────────────────────────────────────────────────────────────

local selfState = {
    godMode = false,
    invisible = false,
    stamina = false,
    noRagdoll = false,
    vehGodMode = false,
    noclip = false,
    spectating = false,
    spectateTarget = nil,
}

local noclipSpeed = Config.NoclipDefaultSpeed or 1.0
local isFrozenSelf = false

-- ─── Notifications ────────────────────────────────────────────────────────────

local function notify(title, desc, notifType)
    notifType = notifType or 'inform'
    if GetResourceState('vi-hud') == 'started' then
        local ok = pcall(exports['vi-hud'][Config.ViHudNotifyExport or 'ShowNotification'],
            exports['vi-hud'], title, desc, notifType)
        if ok then return end
    end
    lib.notify({ title = title, description = desc, type = notifType })
end

-- ─── Noclip thread ────────────────────────────────────────────────────────────

CreateThread(function()
    while true do
        if selfState.noclip then
            Wait(0)
            local ped = PlayerPedId()
            SetEntityCollision(ped, false, false)
            SetEntityVelocity(ped, 0.0, 0.0, 0.0)

            local camRot = GetGameplayCamRot(2)
            local rotX = math.rad(camRot[2])
            local rotZ = math.rad(camRot[3])

            local fwd = GetControlNormal(0, 32)   -- move_up_only   (W/S)
            local strafe = GetControlNormal(0, 34) -- move_right_only (A/D)

            local speed = noclipSpeed
            if IsControlPressed(0, 21) then -- sprint key
                speed = speed * Config.NoclipFastMultiplier
            end

            local upDir = 0.0
            if IsControlPressed(0, 44) then upDir = 1.0 end   -- jump
            if IsControlPressed(0, 36) then upDir = -1.0 end  -- duck

            local cosX = math.cos(rotX)
            local dx = -math.sin(rotZ) * cosX * fwd   + -math.cos(rotZ) * strafe
            local dy =  math.cos(rotZ) * cosX * fwd   +  -math.sin(rotZ) * strafe
            local dz =  math.sin(rotX) * fwd + upDir

            local pos = GetEntityCoords(ped)
            local step = speed * 0.05
            SetEntityCoordsNoOffset(ped, pos[1] + dx * step, pos[2] + dy * step, pos[3] + dz * step, false, false, false)
        else
            Wait(500)
        end
    end
end)

-- ─── Continuous self-option enforcement ───────────────────────────────────────

CreateThread(function()
    while true do
        Wait(500)
        local ped = PlayerPedId()
        if selfState.godMode then
            SetEntityInvincible(ped, true)
            SetEntityHealth(ped, 200)
            SetPedArmour(ped, 100)
        end
        if selfState.invisible then
            SetEntityVisible(ped, false, false)
            SetEntityAlpha(ped, 0, false)
        end
        if selfState.stamina then
            ResetPlayerStamina(PlayerId())
        end
        if selfState.noRagdoll then
            SetPedCanRagdoll(ped, false)
        end
        if selfState.vehGodMode then
            local veh = GetVehiclePedIsIn(ped, false)
            if veh ~= 0 then
                SetEntityInvincible(veh, true)
                SetVehicleCanBreak(veh, false)
                SetVehicleBodyHealth(veh, 1000.0)
                SetVehicleEngineHealth(veh, 1000.0)
                SetVehiclePetrolTankHealth(veh, 1000.0)
            end
        end
    end
end)

-- ─── NUI → Client callbacks ───────────────────────────────────────────────────

RegisterNUICallback('npwd_admin:getPermissions', function(_, cb)
    local perms = lib.callback.await('npwd_admin:getPermissions', false)
    cb({ status = 'ok', data = perms or {} })
end)

RegisterNUICallback('npwd_admin:getSelfStatus', function(_, cb)
    cb({ status = 'ok', data = selfState })
end)

RegisterNUICallback('npwd_admin:getPlayers', function(_, cb)
    local players = lib.callback.await('npwd_admin:getPlayers', false)
    cb({ status = 'ok', data = players or {} })
end)

RegisterNUICallback('npwd_admin:playerAction', function(data, cb)
    local result = lib.callback.await('npwd_admin:playerAction', false, data.action, data.targetId)
    if not result then
        cb({ status = 'error', msg = 'Server error' })
        return
    end
    if not result.ok then
        notify('Admin', result.msg or 'Action failed', 'error')
        cb({ status = 'error', msg = result.msg })
        return
    end

    if data.action == 'teleport' and result.coords then
        local c = result.coords
        RequestCollisionAtCoord(c.x, c.y, c.z)
        SetEntityCoordsNoOffset(PlayerPedId(), c.x, c.y, c.z + 0.5, false, false, false)
        notify('Teleport', 'Teleported to player', 'inform')
    elseif data.action == 'spectate' and result.targetNetId then
        selfState.spectating = true
        selfState.spectateTarget = result.targetNetId
        NetworkSetInSpectatorMode(true, result.targetNetId)
        notify('Spectate', 'Spectating player (press F5 to stop)', 'inform')
    elseif data.action == 'kick' then
        notify('Admin', 'Player kicked', 'success')
    elseif data.action == 'kill' then
        notify('Admin', 'Player killed', 'success')
    elseif data.action == 'freeze' or data.action == 'unfreeze' then
        notify('Admin', 'Freeze state changed', 'success')
    elseif data.action == 'bring' or data.action == 'summon' then
        notify('Admin', 'Player teleported to you', 'success')
    end

    cb({ status = 'ok' })
end)

RegisterNUICallback('npwd_admin:sendMessage', function(data, cb)
    local result = lib.callback.await('npwd_admin:sendMessage', false, data.targetId, data.message)
    if result and result.ok then
        cb({ status = 'ok' })
    else
        cb({ status = 'error', msg = (result and result.msg) or 'Error' })
    end
end)

RegisterNUICallback('npwd_admin:toggleSelf', function(data, cb)
    local key = data.key
    local value = data.value

    local aceMap = {
        godMode   = 'npwd_admin.player_options.godmode',
        invisible = 'npwd_admin.player_options.invisible',
        stamina   = 'npwd_admin.player_options.stamina',
        noRagdoll = 'npwd_admin.player_options.noragdoll',
        vehGodMode = 'npwd_admin.vehicle_options.godmode',
        noclip    = 'npwd_admin.misc.noclip',
    }

    local ace = aceMap[key]
    if not ace then
        cb({ status = 'error', msg = 'Unknown toggle' })
        return
    end

    local allowed = lib.callback.await('npwd_admin:checkSelfPerm', false, ace)
    if not allowed then
        notify('Admin', 'No permission', 'error')
        cb({ status = 'error', msg = 'No permission' })
        return
    end

    selfState[key] = value

    local ped = PlayerPedId()

    if key == 'godMode' and not value then
        SetEntityInvincible(ped, false)
    elseif key == 'invisible' and not value then
        SetEntityVisible(ped, true, false)
        ResetEntityAlpha(ped)
    elseif key == 'noRagdoll' and not value then
        SetPedCanRagdoll(ped, true)
    elseif key == 'noclip' and not value then
        SetEntityCollision(ped, true, true)
    elseif key == 'vehGodMode' and not value then
        local veh = GetVehiclePedIsIn(ped, false)
        if veh ~= 0 then
            SetEntityInvincible(veh, false)
            SetVehicleCanBreak(veh, true)
        end
    end

    notify('Admin', key .. ' ' .. (value and 'enabled' or 'disabled'), 'inform')
    cb({ status = 'ok', state = selfState })
end)

RegisterNUICallback('npwd_admin:selfAction', function(data, cb)
    local action = data.action
    local ped = PlayerPedId()

    if action == 'heal' then
        local allowed = lib.callback.await('npwd_admin:checkSelfPerm', false, 'npwd_admin.player_options.heal')
        if not allowed then cb({ status = 'error', msg = 'No permission' }) return end
        SetEntityHealth(ped, 200)
        SetPedArmour(ped, 100)
        ClearPedBloodDamage(ped)
        notify('Admin', 'Healed and armoured', 'success')

    elseif action == 'clearblood' then
        local allowed = lib.callback.await('npwd_admin:checkSelfPerm', false, 'npwd_admin.player_options.heal')
        if not allowed then cb({ status = 'error', msg = 'No permission' }) return end
        ClearPedBloodDamage(ped)
        ClearPedWetness(ped)
        notify('Admin', 'Blood cleared', 'success')

    elseif action == 'armor' then
        local allowed = lib.callback.await('npwd_admin:checkSelfPerm', false, 'npwd_admin.player_options.heal')
        if not allowed then cb({ status = 'error', msg = 'No permission' }) return end
        SetPedArmour(ped, 100)
        notify('Admin', 'Armor filled', 'success')

    elseif action == 'clearwanted' then
        local allowed = lib.callback.await('npwd_admin:checkSelfPerm', false, 'npwd_admin.player_options.wanted')
        if not allowed then cb({ status = 'error', msg = 'No permission' }) return end
        SetPlayerWantedLevel(PlayerId(), 0, false)
        SetPlayerWantedLevelNow(PlayerId(), false)
        notify('Admin', 'Wanted level cleared', 'success')
    end

    cb({ status = 'ok' })
end)

RegisterNUICallback('npwd_admin:setWanted', function(data, cb)
    local result = lib.callback.await('npwd_admin:setWanted', false, data.level)
    cb(result and result.ok and { status = 'ok' } or { status = 'error' })
end)

-- Vehicle spawning

RegisterNUICallback('npwd_admin:spawnVehicle', function(data, cb)
    local result = lib.callback.await('npwd_admin:spawnVehicle', false, data.model)
    if not result or not result.ok then
        notify('Vehicle', 'No permission to spawn', 'error')
        cb({ status = 'error' })
        return
    end

    local model = data.model
    local hash = GetHashKey(model)
    if not IsModelValid(hash) then
        notify('Vehicle', 'Invalid model: ' .. model, 'error')
        cb({ status = 'error', msg = 'Invalid model' })
        return
    end

    RequestModel(hash)
    local timeout = 5000
    local start = GetGameTimer()
    while not HasModelLoaded(hash) do
        Wait(50)
        if (GetGameTimer() - start) > timeout then
            notify('Vehicle', 'Model load timeout', 'error')
            cb({ status = 'error', msg = 'Timeout' })
            return
        end
    end

    local ped = PlayerPedId()
    local pos = GetEntityCoords(ped)
    local heading = GetEntityHeading(ped)

    -- Delete current vehicle if requested
    local prevVeh = GetVehiclePedIsIn(ped, false)
    if prevVeh ~= 0 and data.deletePrev then
        DeleteEntity(prevVeh)
    end

    local veh = CreateVehicle(hash, pos[1], pos[2], pos[3], heading, true, false)
    SetPedIntoVehicle(ped, veh, -1)
    SetVehicleOnGroundProperly(veh)
    if Config.SpawnedVehiclesLocked then
        SetVehicleDoorsLocked(veh, 2) -- locked for non-occupants
    end
    SetModelAsNoLongerNeeded(hash)

    notify('Vehicle', 'Spawned ' .. model, 'success')
    cb({ status = 'ok' })
end)

RegisterNUICallback('npwd_admin:vehicleAction', function(data, cb)
    local allowed = lib.callback.await('npwd_admin:checkVehiclePerm', false, data.action)
    if not allowed then
        notify('Vehicle', 'No permission', 'error')
        cb({ status = 'error', msg = 'No permission' })
        return
    end

    local ped = PlayerPedId()
    local veh = GetVehiclePedIsIn(ped, false)
    if veh == 0 then
        notify('Vehicle', 'Not in a vehicle', 'error')
        cb({ status = 'error', msg = 'Not in vehicle' })
        return
    end

    local action = data.action

    if action == 'repair' then
        SetVehicleFixed(veh)
        SetVehicleBodyHealth(veh, 1000.0)
        SetVehicleEngineHealth(veh, 1000.0)
        SetVehiclePetrolTankHealth(veh, 1000.0)
        WashDecalsFromVehicle(veh, 1.0)
        notify('Vehicle', 'Vehicle repaired', 'success')

    elseif action == 'clean' then
        WashDecalsFromVehicle(veh, 1.0)
        SetVehicleDirtLevel(veh, 0.0)
        notify('Vehicle', 'Vehicle cleaned', 'success')

    elseif action == 'flip' then
        SetVehicleOnGroundProperly(veh)
        notify('Vehicle', 'Vehicle flipped upright', 'success')

    elseif action == 'delete' then
        SetPedIntoVehicle(ped, 0, -1)
        TaskLeaveAnyVehicle(ped, 0, 16)
        Wait(500)
        DeleteEntity(veh)
        notify('Vehicle', 'Vehicle deleted', 'success')

    elseif action == 'color' then
        SetVehicleColours(veh, tonumber(data.primary) or 0, tonumber(data.secondary) or 0)
        notify('Vehicle', 'Colors applied', 'success')

    elseif action == 'livery' then
        SetVehicleLivery(veh, tonumber(data.livery) or 0)
        notify('Vehicle', 'Livery applied', 'success')

    elseif action == 'extra' then
        local extraId = tonumber(data.extra)
        if extraId then
            local enabled = DoesExtraExist(veh, extraId)
            SetVehicleExtra(veh, extraId, enabled and 1 or 0)
        end

    elseif action == 'neon' then
        local r = tonumber(data.r) or 255
        local g = tonumber(data.g) or 0
        local b = tonumber(data.b) or 0
        SetVehicleNeonLightsColour(veh, r, g, b)
        SetVehicleNeonLightEnabled(veh, 0, true)
        SetVehicleNeonLightEnabled(veh, 1, true)
        SetVehicleNeonLightEnabled(veh, 2, true)
        SetVehicleNeonLightEnabled(veh, 3, true)
        notify('Vehicle', 'Neon applied', 'success')

    elseif action == 'neon_off' then
        SetVehicleNeonLightEnabled(veh, 0, false)
        SetVehicleNeonLightEnabled(veh, 1, false)
        SetVehicleNeonLightEnabled(veh, 2, false)
        SetVehicleNeonLightEnabled(veh, 3, false)
        notify('Vehicle', 'Neon disabled', 'success')

    elseif action == 'plate' then
        if data.plate and #data.plate <= 8 then
            SetVehicleNumberPlateText(veh, data.plate)
            notify('Vehicle', 'Plate set', 'success')
        end
    end

    cb({ status = 'ok' })
end)

RegisterNUICallback('npwd_admin:getVehicleInfo', function(_, cb)
    local ped = PlayerPedId()
    local veh = GetVehiclePedIsIn(ped, false)
    if veh == 0 then
        cb({ status = 'ok', data = { inVehicle = false } })
        return
    end
    local model = GetDisplayNameFromVehicleModel(GetEntityModel(veh))
    local liveryCount = GetVehicleLiveryCount(veh)
    local maxExtras = 12
    local extras = {}
    for i = 0, maxExtras do
        if DoesExtraExist(veh, i) then
            extras[#extras + 1] = { id = i, enabled = IsVehicleExtraTurnedOn(veh, i) }
        end
    end
    cb({
        status = 'ok',
        data = {
            inVehicle = true,
            model = model,
            liveryCount = liveryCount,
            extras = extras,
            plate = GetVehicleNumberPlateText(veh),
        }
    })
end)

-- Weapons

RegisterNUICallback('npwd_admin:giveWeapon', function(data, cb)
    local allowed = lib.callback.await('npwd_admin:checkWeaponPerm', false, 'give')
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end
    local ped = PlayerPedId()
    local hash = GetHashKey(data.weapon)
    GiveWeaponToPed(ped, hash, tonumber(data.ammo) or 250, false, true)
    notify('Weapons', 'Given ' .. data.weapon, 'success')
    cb({ status = 'ok' })
end)

RegisterNUICallback('npwd_admin:removeWeapon', function(data, cb)
    local allowed = lib.callback.await('npwd_admin:checkWeaponPerm', false, 'remove')
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end
    local ped = PlayerPedId()
    local hash = GetHashKey(data.weapon)
    RemoveWeaponFromPed(ped, hash)
    notify('Weapons', 'Removed ' .. data.weapon, 'success')
    cb({ status = 'ok' })
end)

RegisterNUICallback('npwd_admin:removeAllWeapons', function(_, cb)
    local allowed = lib.callback.await('npwd_admin:checkWeaponPerm', false, 'remove')
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end
    RemoveAllPedWeapons(PlayerPedId(), true)
    notify('Weapons', 'All weapons removed', 'success')
    cb({ status = 'ok' })
end)

RegisterNUICallback('npwd_admin:setAmmo', function(data, cb)
    local allowed = lib.callback.await('npwd_admin:checkWeaponPerm', false, 'ammo')
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end
    local ped = PlayerPedId()
    local hash = GetHashKey(data.weapon)
    SetPedAmmo(ped, hash, tonumber(data.ammo) or 250)
    SetAmmoInClip(ped, hash, tonumber(data.clip) or 30)
    cb({ status = 'ok' })
end)

-- Teleport

RegisterNUICallback('npwd_admin:teleportWaypoint', function(_, cb)
    local allowed = lib.callback.await('npwd_admin:checkSelfPerm', false, 'npwd_admin.teleport.waypoint')
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end
    local blip = GetFirstBlipInfoId(8)
    if not DoesBlipExist(blip) then
        notify('Teleport', 'No waypoint set', 'error')
        cb({ status = 'error', msg = 'No waypoint' })
        return
    end
    local coords = GetBlipInfoIdCoord(blip)
    local safeZ = coords[3]
    -- Try to find ground Z
    local found, groundZ = GetGroundZFor_3dCoord(coords[1], coords[2], 1000.0, false)
    if found then safeZ = groundZ + 1.0 end
    RequestCollisionAtCoord(coords[1], coords[2], safeZ)
    SetEntityCoordsNoOffset(PlayerPedId(), coords[1], coords[2], safeZ, false, false, false)
    notify('Teleport', 'Teleported to waypoint', 'success')
    cb({ status = 'ok' })
end)

RegisterNUICallback('npwd_admin:teleportCoords', function(data, cb)
    local allowed = lib.callback.await('npwd_admin:checkSelfPerm', false, 'npwd_admin.teleport.coords')
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end
    local x = tonumber(data.x)
    local y = tonumber(data.y)
    local z = tonumber(data.z)
    if not x or not y or not z then
        cb({ status = 'error', msg = 'Invalid coords' })
        return
    end
    RequestCollisionAtCoord(x, y, z)
    SetEntityCoordsNoOffset(PlayerPedId(), x, y, z, false, false, false)
    notify('Teleport', ('Teleported to %.1f, %.1f, %.1f'):format(x, y, z), 'success')
    cb({ status = 'ok' })
end)

RegisterNUICallback('npwd_admin:getCoords', function(_, cb)
    local pos = GetEntityCoords(PlayerPedId())
    local heading = GetEntityHeading(PlayerPedId())
    cb({
        status = 'ok',
        data = { x = pos[1], y = pos[2], z = pos[3], heading = heading }
    })
end)

RegisterNUICallback('npwd_admin:getSavedLocations', function(_, cb)
    local raw = GetResourceKvpString('npwd_admin_locations')
    local locs = {}
    if raw and raw ~= '' then
        local ok, data = pcall(json.decode, raw)
        if ok and type(data) == 'table' then locs = data end
    end
    cb({ status = 'ok', data = locs })
end)

RegisterNUICallback('npwd_admin:saveLocation', function(data, cb)
    local allowed = lib.callback.await('npwd_admin:checkSelfPerm', false, 'npwd_admin.teleport.saved')
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end
    local raw = GetResourceKvpString('npwd_admin_locations')
    local locs = {}
    if raw and raw ~= '' then
        local ok, d = pcall(json.decode, raw)
        if ok and type(d) == 'table' then locs = d end
    end
    local pos = GetEntityCoords(PlayerPedId())
    local heading = GetEntityHeading(PlayerPedId())
    locs[#locs + 1] = {
        id = tostring(math.floor(GetGameTimer())),
        name = data.name or 'Location ' .. (#locs + 1),
        x = pos[1], y = pos[2], z = pos[3], heading = heading,
    }
    SetResourceKvp('npwd_admin_locations', json.encode(locs))
    notify('Teleport', 'Location saved', 'success')
    cb({ status = 'ok', data = locs })
end)

RegisterNUICallback('npwd_admin:deleteLocation', function(data, cb)
    local raw = GetResourceKvpString('npwd_admin_locations')
    if not raw or raw == '' then cb({ status = 'ok', data = {} }) return end
    local ok, locs = pcall(json.decode, raw)
    if not ok or type(locs) ~= 'table' then cb({ status = 'ok', data = {} }) return end
    local newLocs = {}
    for _, loc in ipairs(locs) do
        if loc.id ~= data.id then newLocs[#newLocs + 1] = loc end
    end
    SetResourceKvp('npwd_admin_locations', json.encode(newLocs))
    cb({ status = 'ok', data = newLocs })
end)

RegisterNUICallback('npwd_admin:teleportSaved', function(data, cb)
    local allowed = lib.callback.await('npwd_admin:checkSelfPerm', false, 'npwd_admin.teleport.saved')
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end
    local x, y, z = tonumber(data.x), tonumber(data.y), tonumber(data.z)
    if not x or not y or not z then
        cb({ status = 'error', msg = 'Invalid coords' })
        return
    end
    RequestCollisionAtCoord(x, y, z)
    SetEntityCoordsNoOffset(PlayerPedId(), x, y, z, false, false, false)
    if data.heading then SetEntityHeading(PlayerPedId(), tonumber(data.heading) or 0) end
    notify('Teleport', 'Teleported to ' .. (data.name or 'location'), 'success')
    cb({ status = 'ok' })
end)

-- World

RegisterNUICallback('npwd_admin:setTime', function(data, cb)
    local result = lib.callback.await('npwd_admin:setTime', false, data.hour, data.minute, data.freeze)
    cb(result and { status = 'ok' } or { status = 'error' })
end)

RegisterNUICallback('npwd_admin:setWeather', function(data, cb)
    local result = lib.callback.await('npwd_admin:setWeather', false, data.weather)
    cb(result and result.ok and { status = 'ok' } or { status = 'error' })
end)

RegisterNUICallback('npwd_admin:setBlackout', function(data, cb)
    local result = lib.callback.await('npwd_admin:setBlackout', false, data.enabled)
    cb(result and result.ok and { status = 'ok' } or { status = 'error' })
end)

RegisterNUICallback('npwd_admin:getWorldState', function(_, cb)
    local state = lib.callback.await('npwd_admin:getWorldState', false)
    cb({ status = 'ok', data = state or {} })
end)

-- Appearance

RegisterNUICallback('npwd_admin:setPedModel', function(data, cb)
    local allowed = lib.callback.await('npwd_admin:checkAppearancePerm', false, 'ped')
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end
    local model = data.model or 'mp_m_freemode_01'
    local hash = GetHashKey(model)
    if not IsModelValid(hash) or not IsModelAVehicle(hash) == false and not IsModelAPed(hash) then
        notify('Appearance', 'Invalid ped model', 'error')
        cb({ status = 'error', msg = 'Invalid model' })
        return
    end
    RequestModel(hash)
    local start = GetGameTimer()
    while not HasModelLoaded(hash) do
        Wait(50)
        if (GetGameTimer() - start) > 5000 then
            cb({ status = 'error', msg = 'Timeout' })
            return
        end
    end
    SetPlayerModel(PlayerId(), hash)
    SetModelAsNoLongerNeeded(hash)
    notify('Appearance', 'Ped model changed', 'success')
    cb({ status = 'ok' })
end)

-- Misc

RegisterNUICallback('npwd_admin:getServerInfo', function(_, cb)
    local info = lib.callback.await('npwd_admin:getServerInfo', false)
    cb({ status = 'ok', data = info or {} })
end)

-- ─── Server → Client events ───────────────────────────────────────────────────

RegisterNetEvent('npwd_admin:freezePlayer', function(enable)
    local ped = PlayerPedId()
    FreezeEntityPosition(ped, enable)
    isFrozenSelf = enable
    notify('Admin', enable and 'You have been frozen' or 'You have been unfrozen', 'inform')
end)

RegisterNetEvent('npwd_admin:killPlayer', function()
    SetEntityHealth(PlayerPedId(), 0)
    notify('Admin', 'You have been killed by an admin', 'error')
end)

RegisterNetEvent('npwd_admin:teleportTo', function(x, y, z)
    RequestCollisionAtCoord(x, y, z)
    SetEntityCoordsNoOffset(PlayerPedId(), x, y, z, false, false, false)
    notify('Admin', 'You have been teleported', 'inform')
end)

RegisterNetEvent('npwd_admin:privateMessage', function(senderName, message)
    notify('[PM] ' .. senderName, message, 'inform')
end)

RegisterNetEvent('npwd_admin:syncTime', function(hour, minute, freeze)
    NetworkOverrideClockTime(hour, minute, 0)
    -- Repeated overrides needed while frozen; use a simple flag
end)

RegisterNetEvent('npwd_admin:syncWeather', function(weather)
    ClearOverrideWeather()
    ClearWeatherTypePersist()
    SetWeatherTypePersist(weather)
    SetWeatherTypeNow(weather)
    SetWeatherTypeNowPersist(weather)
end)

RegisterNetEvent('npwd_admin:syncBlackout', function(enabled)
    SetArtificialLightsState(enabled)
end)

-- ─── Spectate stop key (F5) ────────────────────────────────────────────────────

CreateThread(function()
    while true do
        Wait(0)
        if selfState.spectating and IsControlJustReleased(0, 166) then -- F5
            selfState.spectating = false
            selfState.spectateTarget = nil
            NetworkSetInSpectatorMode(false, PlayerPedId())
            notify('Spectate', 'Spectate stopped', 'inform')
        end
    end
end)
