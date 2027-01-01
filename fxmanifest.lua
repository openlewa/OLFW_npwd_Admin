fx_version 'cerulean'
game 'gta5'
-- NPWD loads this app inside its own NUI; Enhanced strict mode would block NUI callbacks.
nui_callback_strict_mode 'false'

name 'npwd_Admin'
author 'openlewa'
description 'vMenu-style admin panel as NPWD phone app'
version '1.0.0'
lua54 'yes'

shared_script '@ox_lib/init.lua'
shared_script 'config.lua'
shared_script 'data/weapon_components.lua'

client_scripts {
    'client/client.lua',
    'client/weapons.lua',
    'client/appearance.lua',
    'client/vehicles.lua',
}

server_script 'server/server.lua'

ui_page 'web/dist/index.html'

files {
    'web/dist/index.html',
    'web/dist/**/*',
}

dependencies {
    'npwd',
    'ox_lib',
}
