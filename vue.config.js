const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
    transpileDependencies: true,
    lintOnSave: false,
    pwa: {
        name: 'Todo App',
        themeColor: '#4DBA87',
        msTileColor: '#000000',
        manifestOptions: {
            name: 'ToDo App',
            short_name: 'todo',
            start_url: '.',
            display: 'standalone',
            background_color: '#ffffff',
            theme_color: '#4DBA87',
            description: 'This is my todo application',
            icons: [
                {
                    src: 'img/icons/android-chrome-192x192.png',
                    sizes: '192x192',
                    type: 'image/png'
                }
            ]
        }
    }
})
