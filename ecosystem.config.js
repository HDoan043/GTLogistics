module.exports = {
  apps: [
    {
      name: "gt-logistics",
      script: "node_modules/next/dist/bin/next",
      // Fix FIX-B1 (M4H-02): Bind strictly to localhost instead of *:3000 behind Nginx
      args: "start -p 3000 -H 127.0.0.1",
      instances: "max",
      exec_mode: "cluster",
      autorestart: true,
      watch: false,
      max_memory_restart: "700M",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
        TRUST_PROXY: "1",
      },
    },
  ],
};
