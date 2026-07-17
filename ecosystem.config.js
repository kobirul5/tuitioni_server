module.exports = {
    apps: [
        {
            name: 'tuitioni',
            script: './dist/server.js',
            args: 'start',
            env: {
                NODE_ENV: 'production',
            }, 
        },
    ],
}; 