-- Full vehicle performance & visual tuning (mod types 0–48)

local MOD_LABELS = {
    [0]  = 'Spoilers',
    [1]  = 'Front Bumper',
    [2]  = 'Rear Bumper',
    [3]  = 'Side Skirt',
    [4]  = 'Exhaust',
    [5]  = 'Frame',
    [6]  = 'Grille',
    [7]  = 'Hood',
    [8]  = 'Fender',
    [9]  = 'Right Fender',
    [10] = 'Roof',
    [11] = 'Engine',
    [12] = 'Brakes',
    [13] = 'Transmission',
    [14] = 'Horns',
    [15] = 'Suspension',
    [16] = 'Armor',
    [18] = 'Turbo',
    [20] = 'Tire Smoke',
    [22] = 'Xenon Headlights',
    [23] = 'Front Wheels',
    [24] = 'Back Wheels',
    [25] = 'Plate Holders',
    [26] = 'Vanity Plates',
    [27] = 'Trim Design',
    [28] = 'Ornaments',
    [29] = 'Dashboard',
    [30] = 'Dial Design',
    [31] = 'Door Speakers',
    [32] = 'Seats',
    [33] = 'Steering Wheel',
    [34] = 'Shift Levers',
    [35] = 'Plaques',
    [36] = 'Speakers',
    [37] = 'Trunk',
    [38] = 'Hydraulics',
    [39] = 'Engine Block',
    [40] = 'Air Filter',
    [41] = 'Struts',
    [42] = 'Arch Cover',
    [43] = 'Aerials',
    [44] = 'Trim',
    [45] = 'Tank',
    [46] = 'Windows',
    [48] = 'Livery',
}

local TOGGLE_MODS = {
    [18] = true, -- turbo
    [20] = true, -- tire smoke
    [22] = true, -- xenon
}

local WHEEL_TYPES = {
    { id = 0, label = 'Sport' },
    { id = 1, label = 'Muscle' },
    { id = 2, label = 'Lowrider' },
    { id = 3, label = 'SUV' },
    { id = 4, label = 'Offroad' },
    { id = 5, label = 'Tuner' },
    { id = 6, label = 'Bike' },
    { id = 7, label = 'High End' },
    { id = 8, label = 'Benny\'s Original' },
    { id = 9, label = 'Benny\'s Bespoke' },
    { id = 10, label = 'Open Wheel' },
    { id = 11, label = 'Street' },
    { id = 12, label = 'Track' },
}

local WINDOW_TINTS = {
    { id = 0, label = 'None' },
    { id = 1, label = 'Pure Black' },
    { id = 2, label = 'Dark Smoke' },
    { id = 3, label = 'Light Smoke' },
    { id = 4, label = 'Stock' },
    { id = 5, label = 'Limo' },
    { id = 6, label = 'Green' },
}

local PLATE_TYPES = {
    { id = 0, label = 'Blue on White 1' },
    { id = 1, label = 'Yellow on Black' },
    { id = 2, label = 'Yellow on Blue' },
    { id = 3, label = 'Blue on White 2' },
    { id = 4, label = 'Blue on White 3' },
    { id = 5, label = 'Yankton' },
}

local XENON_COLORS = {
    { id = 0,  label = 'White' },
    { id = 1,  label = 'Blue' },
    { id = 2,  label = 'Electric Blue' },
    { id = 3,  label = 'Mint Green' },
    { id = 4,  label = 'Lime Green' },
    { id = 5,  label = 'Yellow' },
    { id = 6,  label = 'Golden Shower' },
    { id = 7,  label = 'Orange' },
    { id = 8,  label = 'Red' },
    { id = 9,  label = 'Pony Pink' },
    { id = 10, label = 'Hot Pink' },
    { id = 11, label = 'Purple' },
    { id = 12, label = 'Blacklight' },
}

local function currentVehicle()
    local ped = PlayerPedId()
    local veh = GetVehiclePedIsIn(ped, false)
    if veh == 0 then return nil end
    return veh
end

local function ensureModKit(veh)
    SetVehicleModKit(veh, 0)
end

local function readModLabel(veh, modType, modIndex)
    if modIndex < 0 then return 'Stock' end
    local label = GetModTextLabel(veh, modType, modIndex)
    if not label or label == '' or label == 'NULL' then
        return ('Mod %d'):format(modIndex)
    end
    local display = GetLabelText(label)
    if not display or display == 'NULL' or display == '' then
        return label
    end
    return display
end

local function buildMods(veh)
    local mods = {}
    for modType = 0, 48 do
        local label = MOD_LABELS[modType]
        if label then
            if TOGGLE_MODS[modType] then
                mods[#mods + 1] = {
                    type = modType,
                    label = label,
                    toggle = true,
                    enabled = IsToggleModOn(veh, modType),
                    count = 0,
                    current = -1,
                    options = {},
                }
            else
                local count = GetNumVehicleMods(veh, modType)
                if count and count > 0 then
                    local current = GetVehicleMod(veh, modType)
                    local options = {
                        { index = -1, label = 'Stock' },
                    }
                    for i = 0, count - 1 do
                        options[#options + 1] = {
                            index = i,
                            label = readModLabel(veh, modType, i),
                        }
                    end
                    mods[#mods + 1] = {
                        type = modType,
                        label = label,
                        toggle = false,
                        enabled = false,
                        count = count,
                        current = current,
                        options = options,
                    }
                end
            end
        end
    end
    return mods
end

local function requestControl(veh)
    if NetworkHasControlOfEntity(veh) then return true end
    local netId = NetworkGetNetworkIdFromEntity(veh)
    SetNetworkIdCanMigrate(netId, true)
    NetworkRequestControlOfEntity(veh)
    local timeout = GetGameTimer() + 1000
    while not NetworkHasControlOfEntity(veh) and GetGameTimer() < timeout do
        Wait(0)
        NetworkRequestControlOfEntity(veh)
    end
    return NetworkHasControlOfEntity(veh)
end

RegisterNUICallback('npwd_admin:getVehicleTuning', function(_, cb)
    local allowed = lib.callback.await('npwd_admin:checkVehiclePerm', false, 'tuning')
    if not allowed then
        -- also allow with legacy mods perm
        allowed = lib.callback.await('npwd_admin:checkVehiclePerm', false, 'mods')
    end
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end

    local veh = currentVehicle()
    if not veh then
        cb({ status = 'ok', data = { inVehicle = false } })
        return
    end

    ensureModKit(veh)
    local pearlescent, wheelColor = GetVehicleExtraColours(veh)
    local xenonColor = 0
    pcall(function()
        xenonColor = GetVehicleXenonLightsColor(veh)
    end)

    cb({
        status = 'ok',
        data = {
            inVehicle = true,
            model = GetDisplayNameFromVehicleModel(GetEntityModel(veh)),
            mods = buildMods(veh),
            wheelType = GetVehicleWheelType(veh),
            wheelTypes = WHEEL_TYPES,
            customTires = GetVehicleModVariation(veh, 23),
            windowTint = GetVehicleWindowTint(veh),
            windowTints = WINDOW_TINTS,
            plateType = GetVehicleNumberPlateTextIndex(veh),
            plateTypes = PLATE_TYPES,
            xenonColor = xenonColor,
            xenonColors = XENON_COLORS,
            pearlescent = pearlescent,
            wheelColor = wheelColor,
            interiorColor = GetVehicleInteriorColour(veh),
            dashboardColor = GetVehicleDashboardColour(veh),
        }
    })
end)

RegisterNUICallback('npwd_admin:setVehicleMod', function(data, cb)
    local allowed = lib.callback.await('npwd_admin:checkVehiclePerm', false, 'tuning')
    if not allowed then
        allowed = lib.callback.await('npwd_admin:checkVehiclePerm', false, 'mods')
    end
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end

    local veh = currentVehicle()
    if not veh then
        cb({ status = 'error', msg = 'Not in vehicle' })
        return
    end
    if not requestControl(veh) then
        cb({ status = 'error', msg = 'No network control' })
        return
    end

    ensureModKit(veh)
    local modType = tonumber(data and data.type)
    if modType == nil then
        cb({ status = 'error', msg = 'Invalid mod' })
        return
    end

    if TOGGLE_MODS[modType] then
        local enable = data and data.enabled == true
        ToggleVehicleMod(veh, modType, enable)
        cb({ status = 'ok', enabled = IsToggleModOn(veh, modType) })
        return
    end

    local index = tonumber(data and data.index)
    if index == nil then
        cb({ status = 'error', msg = 'Invalid index' })
        return
    end
    local customTires = data and data.customTires == true
    SetVehicleMod(veh, modType, index, customTires)
    cb({ status = 'ok', current = GetVehicleMod(veh, modType) })
end)

RegisterNUICallback('npwd_admin:setVehicleWheelType', function(data, cb)
    local allowed = lib.callback.await('npwd_admin:checkVehiclePerm', false, 'tuning')
    if not allowed then
        allowed = lib.callback.await('npwd_admin:checkVehiclePerm', false, 'mods')
    end
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end
    local veh = currentVehicle()
    if not veh then cb({ status = 'error', msg = 'Not in vehicle' }) return end
    if not requestControl(veh) then cb({ status = 'error', msg = 'No network control' }) return end
    ensureModKit(veh)
    local wheelType = tonumber(data and data.wheelType) or 0
    local keepWheel = GetVehicleMod(veh, 23)
    SetVehicleWheelType(veh, wheelType)
    -- Re-apply wheel mod after type change
    if keepWheel >= 0 then
        SetVehicleMod(veh, 23, 0, GetVehicleModVariation(veh, 23))
    end
    cb({ status = 'ok', data = { mods = buildMods(veh), wheelType = GetVehicleWheelType(veh) } })
end)

RegisterNUICallback('npwd_admin:setVehicleExtraTuning', function(data, cb)
    local allowed = lib.callback.await('npwd_admin:checkVehiclePerm', false, 'tuning')
    if not allowed then
        allowed = lib.callback.await('npwd_admin:checkVehiclePerm', false, 'mods')
    end
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end
    local veh = currentVehicle()
    if not veh then cb({ status = 'error', msg = 'Not in vehicle' }) return end
    if not requestControl(veh) then cb({ status = 'error', msg = 'No network control' }) return end
    ensureModKit(veh)

    local action = data and data.action
    if action == 'windowTint' then
        SetVehicleWindowTint(veh, tonumber(data.value) or 0)
    elseif action == 'plateType' then
        SetVehicleNumberPlateTextIndex(veh, tonumber(data.value) or 0)
    elseif action == 'xenonColor' then
        ToggleVehicleMod(veh, 22, true)
        pcall(function()
            SetVehicleXenonLightsColor(veh, tonumber(data.value) or 0)
        end)
    elseif action == 'customTires' then
        local wheel = GetVehicleMod(veh, 23)
        SetVehicleMod(veh, 23, wheel, data.value == true)
    elseif action == 'pearlescent' then
        local _, wheelColor = GetVehicleExtraColours(veh)
        SetVehicleExtraColours(veh, tonumber(data.value) or 0, wheelColor)
    elseif action == 'wheelColor' then
        local pearl, _ = GetVehicleExtraColours(veh)
        SetVehicleExtraColours(veh, pearl, tonumber(data.value) or 0)
    elseif action == 'interiorColor' then
        SetVehicleInteriorColour(veh, tonumber(data.value) or 0)
    elseif action == 'dashboardColor' then
        SetVehicleDashboardColour(veh, tonumber(data.value) or 0)
    elseif action == 'tireSmoke' then
        ToggleVehicleMod(veh, 20, true)
        SetVehicleTyreSmokeColor(veh, tonumber(data.r) or 255, tonumber(data.g) or 255, tonumber(data.b) or 255)
    else
        cb({ status = 'error', msg = 'Unknown action' })
        return
    end

    cb({ status = 'ok' })
end)

RegisterNUICallback('npwd_admin:vehicleTuningPreset', function(data, cb)
    local allowed = lib.callback.await('npwd_admin:checkVehiclePerm', false, 'tuning')
    if not allowed then
        allowed = lib.callback.await('npwd_admin:checkVehiclePerm', false, 'mods')
    end
    if not allowed then
        cb({ status = 'error', msg = 'No permission' })
        return
    end
    local veh = currentVehicle()
    if not veh then cb({ status = 'error', msg = 'Not in vehicle' }) return end
    if not requestControl(veh) then cb({ status = 'error', msg = 'No network control' }) return end
    ensureModKit(veh)

    local preset = data and data.preset
    if preset == 'max' then
        local performance = { 11, 12, 13, 15, 16 }
        for i = 1, #performance do
            local modType = performance[i]
            local count = GetNumVehicleMods(veh, modType)
            if count and count > 0 then
                SetVehicleMod(veh, modType, count - 1, false)
            end
        end
        ToggleVehicleMod(veh, 18, true) -- turbo
        ToggleVehicleMod(veh, 22, true) -- xenon
    elseif preset == 'reset' then
        for modType = 0, 48 do
            if TOGGLE_MODS[modType] then
                ToggleVehicleMod(veh, modType, false)
            else
                local count = GetNumVehicleMods(veh, modType)
                if count and count > 0 then
                    SetVehicleMod(veh, modType, -1, false)
                end
            end
        end
        SetVehicleWindowTint(veh, 0)
        SetVehicleWheelType(veh, 0)
    else
        cb({ status = 'error', msg = 'Unknown preset' })
        return
    end

    cb({ status = 'ok', data = { mods = buildMods(veh) } })
end)
