-- Clothing editor + outfit slots + optional fivem-appearance bridge

local COMPONENT_LABELS = {
    [0] = 'Face',
    [1] = 'Mask',
    [2] = 'Hair',
    [3] = 'Torso',
    [4] = 'Legs',
    [5] = 'Bag / Parachute',
    [6] = 'Shoes',
    [7] = 'Accessory',
    [8] = 'Undershirt',
    [9] = 'Body Armor',
    [10] = 'Decals',
    [11] = 'Tops',
}

local PROP_LABELS = {
    [0] = 'Hat',
    [1] = 'Glasses',
    [2] = 'Ears',
    [6] = 'Watch',
    [7] = 'Bracelet',
}

local PROP_SLOTS = { 0, 1, 2, 6, 7 }
local OUTFIT_SLOTS = 8
local KVP_OUTFITS = 'npwd_admin_outfits'

local function readOutfits()
    local raw = GetResourceKvpString(KVP_OUTFITS)
    if not raw or raw == '' then return {} end
    local ok, data = pcall(json.decode, raw)
    if ok and type(data) == 'table' then return data end
    return {}
end

local function writeOutfits(outfits)
    SetResourceKvp(KVP_OUTFITS, json.encode(outfits))
end

local function captureOutfit(ped)
    local components = {}
    for i = 0, 11 do
        components[#components + 1] = {
            id = i,
            drawable = GetPedDrawableVariation(ped, i),
            texture = GetPedTextureVariation(ped, i),
            palette = GetPedPaletteVariation(ped, i),
        }
    end
    local props = {}
    for i = 1, #PROP_SLOTS do
        local propId = PROP_SLOTS[i]
        local drawable = GetPedPropIndex(ped, propId)
        props[#props + 1] = {
            id = propId,
            drawable = drawable,
            texture = drawable >= 0 and GetPedPropTextureIndex(ped, propId) or 0,
        }
    end
    return {
        model = GetEntityModel(ped),
        components = components,
        props = props,
    }
end

local function applyOutfit(ped, outfit)
    if type(outfit) ~= 'table' then return end
    if type(outfit.components) == 'table' then
        for i = 1, #outfit.components do
            local c = outfit.components[i]
            if c and c.id ~= nil then
                SetPedComponentVariation(ped, c.id, c.drawable or 0, c.texture or 0, c.palette or 0)
            end
        end
    end
    if type(outfit.props) == 'table' then
        for i = 1, #outfit.props do
            local p = outfit.props[i]
            if p and p.id ~= nil then
                if (p.drawable or -1) < 0 then
                    ClearPedProp(ped, p.id)
                else
                    SetPedPropIndex(ped, p.id, p.drawable, p.texture or 0, true)
                end
            end
        end
    end
end

local function fivemAppearanceStarted()
    return GetResourceState('fivem-appearance') == 'started'
        or GetResourceState('illenium-appearance') == 'started'
end

local function appearanceResourceName()
    if GetResourceState('fivem-appearance') == 'started' then return 'fivem-appearance' end
    if GetResourceState('illenium-appearance') == 'started' then return 'illenium-appearance' end
    return nil
end

local function tryPersistAppearance()
    -- Prefer fivem-appearance / illenium getPedAppearance + setPlayerAppearance when present.
    -- ND_Core stores character data in metadata; there is no dedicated appearance column in the
    -- openlewa ND_Core schema, so we keep KVP outfits as the primary save path and note that.
    local res = appearanceResourceName()
    if not res then return false, 'kvp' end

    local ped = PlayerPedId()
    local ok, appearance = pcall(function()
        return exports[res]:getPedAppearance(ped)
    end)
    if not ok or not appearance then return false, 'kvp' end

    -- Apply through the appearance resource so its own listeners can sync if configured.
    pcall(function()
        exports[res]:setPlayerAppearance(appearance)
    end)

    -- Best-effort ND_Core metadata write when available.
    if GetResourceState('ND_Core') == 'started' then
        pcall(function()
            local NDCore = exports['ND_Core']
            local player = NDCore:getPlayer()
            if player and player.setMetadata then
                player.setMetadata('appearance', appearance)
            elseif player and player.metadata then
                TriggerServerEvent('ND:updateCharacter', 'metadata')
            end
        end)
    end

    return true, res
end

RegisterNUICallback('npwd_admin:getClothingState', function(_, cb)
    local allowed = lib.callback.await('npwd_admin:checkAppearancePerm', false, 'clothing')
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end

    local ped = PlayerPedId()
    local components = {}
    for i = 0, 11 do
        local drawableCount = GetNumberOfPedDrawableVariations(ped, i)
        local drawable = GetPedDrawableVariation(ped, i)
        local textureCount = GetNumberOfPedTextureVariations(ped, i, drawable)
        components[#components + 1] = {
            id = i,
            label = COMPONENT_LABELS[i] or ('Component ' .. tostring(i)),
            drawable = drawable,
            texture = GetPedTextureVariation(ped, i),
            drawableMax = math.max(0, drawableCount - 1),
            textureMax = math.max(0, textureCount - 1),
        }
    end

    local props = {}
    for i = 1, #PROP_SLOTS do
        local propId = PROP_SLOTS[i]
        local drawable = GetPedPropIndex(ped, propId)
        local drawableCount = GetNumberOfPedPropDrawableVariations(ped, propId)
        local textureCount = 0
        if drawable >= 0 then
            textureCount = GetNumberOfPedPropTextureVariations(ped, propId, drawable)
        end
        props[#props + 1] = {
            id = propId,
            label = PROP_LABELS[propId] or ('Prop ' .. tostring(propId)),
            drawable = drawable,
            texture = drawable >= 0 and GetPedPropTextureIndex(ped, propId) or 0,
            drawableMax = math.max(0, drawableCount - 1),
            textureMax = math.max(0, textureCount - 1),
            removable = true,
        }
    end

    cb({
        status = 'ok',
        data = {
            components = components,
            props = props,
            hasFivemAppearance = fivemAppearanceStarted(),
            appearanceResource = appearanceResourceName(),
            persistNote = 'Outfits are saved in resource KVP. ND_Core has no dedicated appearance column; fivem-appearance sync is best-effort when present.',
        }
    })
end)

RegisterNUICallback('npwd_admin:setClothingComponent', function(data, cb)
    local allowed = lib.callback.await('npwd_admin:checkAppearancePerm', false, 'clothing')
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end

    local ped = PlayerPedId()
    local componentId = tonumber(data and data.id)
    local drawable = tonumber(data and data.drawable)
    local texture = tonumber(data and data.texture) or 0
    if componentId == nil or drawable == nil then
        cb({ status = 'error', msg = 'Invalid component' })
        return
    end

    local maxDrawable = GetNumberOfPedDrawableVariations(ped, componentId) - 1
    if drawable < 0 then drawable = 0 end
    if drawable > maxDrawable then drawable = maxDrawable end

    local maxTexture = GetNumberOfPedTextureVariations(ped, componentId, drawable) - 1
    if texture < 0 then texture = 0 end
    if texture > maxTexture then texture = maxTexture end

    SetPedComponentVariation(ped, componentId, drawable, texture, 0)

    cb({
        status = 'ok',
        data = {
            id = componentId,
            drawable = drawable,
            texture = texture,
            drawableMax = math.max(0, maxDrawable),
            textureMax = math.max(0, maxTexture),
        }
    })
end)

RegisterNUICallback('npwd_admin:setClothingProp', function(data, cb)
    local allowed = lib.callback.await('npwd_admin:checkAppearancePerm', false, 'clothing')
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end

    local ped = PlayerPedId()
    local propId = tonumber(data and data.id)
    local drawable = tonumber(data and data.drawable)
    local texture = tonumber(data and data.texture) or 0
    local remove = data and data.remove == true
    if propId == nil then
        cb({ status = 'error', msg = 'Invalid prop' })
        return
    end

    if remove or (drawable ~= nil and drawable < 0) then
        ClearPedProp(ped, propId)
        cb({
            status = 'ok',
            data = {
                id = propId,
                drawable = -1,
                texture = 0,
                drawableMax = math.max(0, GetNumberOfPedPropDrawableVariations(ped, propId) - 1),
                textureMax = 0,
            }
        })
        return
    end

    if drawable == nil then
        cb({ status = 'error', msg = 'Invalid drawable' })
        return
    end

    local maxDrawable = GetNumberOfPedPropDrawableVariations(ped, propId) - 1
    if drawable > maxDrawable then drawable = maxDrawable end
    if drawable < 0 then drawable = 0 end

    local maxTexture = GetNumberOfPedPropTextureVariations(ped, propId, drawable) - 1
    if texture < 0 then texture = 0 end
    if texture > maxTexture then texture = maxTexture end

    SetPedPropIndex(ped, propId, drawable, texture, true)

    cb({
        status = 'ok',
        data = {
            id = propId,
            drawable = drawable,
            texture = texture,
            drawableMax = math.max(0, maxDrawable),
            textureMax = math.max(0, maxTexture),
        }
    })
end)

RegisterNUICallback('npwd_admin:getOutfits', function(_, cb)
    local allowed = lib.callback.await('npwd_admin:checkAppearancePerm', false, 'outfits')
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end
    local outfits = readOutfits()
    local list = {}
    for slot = 1, OUTFIT_SLOTS do
        local entry = outfits[tostring(slot)] or outfits[slot]
        list[#list + 1] = {
            slot = slot,
            name = entry and entry.name or nil,
            empty = entry == nil,
        }
    end
    cb({ status = 'ok', data = { slots = list, maxSlots = OUTFIT_SLOTS, persist = 'kvp' } })
end)

RegisterNUICallback('npwd_admin:saveOutfit', function(data, cb)
    local allowed = lib.callback.await('npwd_admin:checkAppearancePerm', false, 'outfits')
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end
    local slot = tonumber(data and data.slot)
    if not slot or slot < 1 or slot > OUTFIT_SLOTS then
        cb({ status = 'error', msg = 'Invalid slot' })
        return
    end
    local outfits = readOutfits()
    local outfit = captureOutfit(PlayerPedId())
    outfit.name = (data and data.name and data.name ~= '') and data.name or ('Outfit ' .. tostring(slot))
    outfit.savedAt = GetCloudTimeAsInt and GetCloudTimeAsInt() or GetGameTimer()
    outfits[tostring(slot)] = outfit
    writeOutfits(outfits)
    tryPersistAppearance()
    cb({ status = 'ok' })
end)

RegisterNUICallback('npwd_admin:loadOutfit', function(data, cb)
    local allowed = lib.callback.await('npwd_admin:checkAppearancePerm', false, 'outfits')
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end
    local slot = tonumber(data and data.slot)
    local outfits = readOutfits()
    local outfit = outfits[tostring(slot)] or outfits[slot]
    if not outfit then
        cb({ status = 'error', msg = 'Empty slot' })
        return
    end
    applyOutfit(PlayerPedId(), outfit)
    tryPersistAppearance()
    cb({ status = 'ok' })
end)

RegisterNUICallback('npwd_admin:deleteOutfit', function(data, cb)
    local allowed = lib.callback.await('npwd_admin:checkAppearancePerm', false, 'outfits')
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end
    local slot = tonumber(data and data.slot)
    local outfits = readOutfits()
    outfits[tostring(slot)] = nil
    writeOutfits(outfits)
    cb({ status = 'ok' })
end)

RegisterNUICallback('npwd_admin:openFivemAppearance', function(_, cb)
    local allowed = lib.callback.await('npwd_admin:checkAppearancePerm', false, 'clothing')
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end
    local res = appearanceResourceName()
    if not res then
        cb({ status = 'error', msg = 'fivem-appearance not running' })
        return
    end
    -- Close phone first so the appearance NUI can take focus
    pcall(function()
        exports.npwd:setPhoneVisible(false)
    end)
    CreateThread(function()
        Wait(300)
        local opened = false
        opened = pcall(function()
            exports[res]:startPlayerCustomization(function(_appearance)
                -- Callback when player finishes / cancels customization
            end)
        end)
        if not opened then
            -- illenium-appearance style
            pcall(function()
                TriggerEvent('fivem-appearance:client:openClothingShopMenu', true)
            end)
            pcall(function()
                TriggerEvent('illenium-appearance:client:openClothingShop', true)
            end)
        end
    end)
    cb({ status = 'ok' })
end)
