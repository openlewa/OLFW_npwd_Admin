local worldTime = { hour = 12, minute = 0, frozen = false }
local currentWeather = 'EXTRASUNNY'
local blackoutActive = false

-- ─── Helpers ─────────────────────────────────────────────────────────────────

local function hasAce(source, ace)
    return IsPlayerAceAllowed(source, ace)
end

local function playerExists(id)
    return GetPlayerPed(id) ~= 0
end

-- ─── Permission query ─────────────────────────────────────────────────────────

lib.callback.register('npwd_admin:getPermissions', function(source)
    local perms = {}
    local categories = {
        'online_players', 'player_options', 'vehicle_options',
        'weapon_options', 'teleport', 'world', 'appearance', 'misc',
    }
    for _, cat in ipairs(categories) do
        if hasAce(source, 'npwd_admin.' .. cat) then
            local actions = {}
            -- enumerate known actions per category
            local catActions = {
                online_players = { 'spectate', 'teleport', 'bring', 'kick', 'freeze', 'kill', 'summon', 'message' },
                player_options = { 'godmode', 'invisible', 'stamina', 'noragdoll', 'wanted', 'heal' },
                vehicle_options = { 'spawn', 'repair', 'godmode', 'mods', 'tuning', 'delete' },
                weapon_options = { 'give', 'remove', 'ammo', 'attachments' },
                teleport = { 'waypoint', 'coords', 'saved' },
                world = { 'time', 'weather', 'blackout', 'freeze_time' },
                appearance = { 'ped', 'clothing', 'outfits' },
                misc = { 'noclip', 'coords', 'serverinfo' },
            }
            for _, action in ipairs(catActions[cat] or {}) do
                if hasAce(source, 'npwd_admin.' .. cat .. '.' .. action) then
                    actions[#actions + 1] = action
                end
            end
            perms[cat] = actions
        end
    end
    return perms
end)

-- ─── Online Players ───────────────────────────────────────────────────────────

lib.callback.register('npwd_admin:getPlayers', function(source)
    if not hasAce(source, 'npwd_admin.online_players') then return nil end
    local players = {}
    for _, pid in ipairs(GetActivePlayers()) do
        local pid_int = tonumber(pid)
        if pid_int then
            players[#players + 1] = {
                id = pid_int,
                name = GetPlayerName(pid_int) or 'Unknown',
                ping = GetPlayerPing(pid_int),
            }
        end
    end
    return players
end)

lib.callback.register('npwd_admin:playerAction', function(source, action, targetId)
    local target = tonumber(targetId)
    if not target or not playerExists(target) then
        return { ok = false, msg = 'Player not found' }
    end

    if action == 'kick' then
        if not hasAce(source, 'npwd_admin.online_players.kick') then
            return { ok = false, msg = 'No permission' }
        end
        DropPlayer(target, 'Kicked by admin')
        return { ok = true }

    elseif action == 'freeze' then
        if not hasAce(source, 'npwd_admin.online_players.freeze') then
            return { ok = false, msg = 'No permission' }
        end
        TriggerClientEvent('npwd_admin:freezePlayer', target, true)
        return { ok = true }

    elseif action == 'unfreeze' then
        if not hasAce(source, 'npwd_admin.online_players.freeze') then
            return { ok = false, msg = 'No permission' }
        end
        TriggerClientEvent('npwd_admin:freezePlayer', target, false)
        return { ok = true }

    elseif action == 'kill' then
        if not hasAce(source, 'npwd_admin.online_players.kill') then
            return { ok = false, msg = 'No permission' }
        end
        TriggerClientEvent('npwd_admin:killPlayer', target)
        return { ok = true }

    elseif action == 'teleport' then
        if not hasAce(source, 'npwd_admin.online_players.teleport') then
            return { ok = false, msg = 'No permission' }
        end
        local targetPed = GetPlayerPed(target)
        local coords = GetEntityCoords(targetPed)
        return { ok = true, coords = { x = coords[1], y = coords[2], z = coords[3] } }

    elseif action == 'bring' then
        if not hasAce(source, 'npwd_admin.online_players.bring') then
            return { ok = false, msg = 'No permission' }
        end
        local sourcePed = GetPlayerPed(source)
        local sourceCoords = GetEntityCoords(sourcePed)
        TriggerClientEvent('npwd_admin:teleportTo', target, sourceCoords[1] + 1.5, sourceCoords[2], sourceCoords[3])
        return { ok = true }

    elseif action == 'summon' then
        if not hasAce(source, 'npwd_admin.online_players.summon') then
            return { ok = false, msg = 'No permission' }
        end
        local sourcePed = GetPlayerPed(source)
        local sourceCoords = GetEntityCoords(sourcePed)
        TriggerClientEvent('npwd_admin:teleportTo', target, sourceCoords[1] + 1.5, sourceCoords[2], sourceCoords[3])
        return { ok = true }

    elseif action == 'spectate' then
        if not hasAce(source, 'npwd_admin.online_players.spectate') then
            return { ok = false, msg = 'No permission' }
        end
        return { ok = true, targetNetId = GetPlayerPed(target) }
    end

    return { ok = false, msg = 'Unknown action' }
end)

lib.callback.register('npwd_admin:sendMessage', function(source, targetId, message)
    if not hasAce(source, 'npwd_admin.online_players.message') then
        return { ok = false, msg = 'No permission' }
    end
    local target = tonumber(targetId)
    if not target or not playerExists(target) then
        return { ok = false, msg = 'Player not found' }
    end
    local senderName = GetPlayerName(source) or 'Admin'
    TriggerClientEvent('npwd_admin:privateMessage', target, senderName, message)
    return { ok = true }
end)

-- ─── Player Options ───────────────────────────────────────────────────────────

lib.callback.register('npwd_admin:checkSelfPerm', function(source, ace)
    return hasAce(source, ace)
end)

lib.callback.register('npwd_admin:setWanted', function(source, level)
    if not hasAce(source, 'npwd_admin.player_options.wanted') then
        return { ok = false, msg = 'No permission' }
    end
    level = math.max(0, math.min(5, tonumber(level) or 0))
    TriggerClientEvent('npwd_admin:applyWanted', source, level)
    return { ok = true }
end)

-- ─── Vehicle Options ─────────────────────────────────────────────────────────

lib.callback.register('npwd_admin:spawnVehicle', function(source, model)
    if not hasAce(source, 'npwd_admin.vehicle_options.spawn') then
        return { ok = false, msg = 'No permission' }
    end
    -- Spawn is performed client-side using the returned OK; server just authorises
    return { ok = true }
end)

lib.callback.register('npwd_admin:checkVehiclePerm', function(source, action)
    local ace = 'npwd_admin.vehicle_options.' .. (action or '')
    return hasAce(source, ace)
end)

-- ─── Weapon Options ───────────────────────────────────────────────────────────

lib.callback.register('npwd_admin:checkWeaponPerm', function(source, action)
    local ace = 'npwd_admin.weapon_options.' .. (action or '')
    return hasAce(source, ace)
end)

-- ─── World ────────────────────────────────────────────────────────────────────

lib.callback.register('npwd_admin:setTime', function(source, hour, minute, freeze)
    if not hasAce(source, 'npwd_admin.world.time') then
        return { ok = false, msg = 'No permission' }
    end
    hour = math.max(0, math.min(23, tonumber(hour) or 12))
    minute = math.max(0, math.min(59, tonumber(minute) or 0))
    worldTime.hour = hour
    worldTime.minute = minute
    worldTime.frozen = freeze == true
    if Config.SyncWorldChanges then
        TriggerClientEvent('npwd_admin:syncTime', -1, hour, minute, freeze == true)
    else
        TriggerClientEvent('npwd_admin:syncTime', source, hour, minute, freeze == true)
    end
    return { ok = true }
end)

lib.callback.register('npwd_admin:setWeather', function(source, weather)
    if not hasAce(source, 'npwd_admin.world.weather') then
        return { ok = false, msg = 'No permission' }
    end
    local valid = {
        EXTRASUNNY = true, CLEAR = true, CLOUDS = true, SMOG = true,
        FOGGY = true, OVERCAST = true, RAIN = true, THUNDER = true,
        CLEARING = true, NEUTRAL = true, SNOW = true, BLIZZARD = true,
        SNOWLIGHT = true, XMAS = true, HALLOWEEN = true,
    }
    if not valid[weather] then
        return { ok = false, msg = 'Invalid weather' }
    end
    currentWeather = weather
    if Config.SyncWorldChanges then
        TriggerClientEvent('npwd_admin:syncWeather', -1, weather)
    else
        TriggerClientEvent('npwd_admin:syncWeather', source, weather)
    end
    return { ok = true }
end)

lib.callback.register('npwd_admin:setBlackout', function(source, enabled)
    if not hasAce(source, 'npwd_admin.world.blackout') then
        return { ok = false, msg = 'No permission' }
    end
    blackoutActive = enabled == true
    if Config.SyncWorldChanges then
        TriggerClientEvent('npwd_admin:syncBlackout', -1, blackoutActive)
    else
        TriggerClientEvent('npwd_admin:syncBlackout', source, blackoutActive)
    end
    return { ok = true }
end)

lib.callback.register('npwd_admin:getWorldState', function(source)
    if not hasAce(source, 'npwd_admin.world') then return nil end
    return {
        hour = worldTime.hour,
        minute = worldTime.minute,
        frozen = worldTime.frozen,
        weather = currentWeather,
        blackout = blackoutActive,
    }
end)

-- ─── Appearance ───────────────────────────────────────────────────────────────

lib.callback.register('npwd_admin:checkAppearancePerm', function(source, action)
    return hasAce(source, 'npwd_admin.appearance.' .. (action or ''))
end)

-- ─── Misc ─────────────────────────────────────────────────────────────────────

lib.callback.register('npwd_admin:checkMiscPerm', function(source, action)
    return hasAce(source, 'npwd_admin.misc.' .. (action or ''))
end)

lib.callback.register('npwd_admin:getServerInfo', function(source)
    if not hasAce(source, 'npwd_admin.misc.serverinfo') then return nil end
    return {
        name = GetConvar('sv_projectName', GetConvar('sv_hostname', 'FiveM Server')),
        maxPlayers = GetConvarInt('sv_maxclients', 32),
        playerCount = #GetActivePlayers(),
        resourceName = GetCurrentResourceName(),
        version = GetResourceMetadata(GetCurrentResourceName(), 'version', 0) or '1.0.0',
    }
end)

-- ─── Sync new players joining ─────────────────────────────────────────────────

AddEventHandler('playerConnecting', function()
    -- Nothing needed; players request state on app open.
end)
