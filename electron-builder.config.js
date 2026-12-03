module.exports = {
  appId: 'com.nexa.aiassistant',
  productName: 'Nexa AI Assistant',
  directories: {
    output: 'release',
    buildResources: 'build',
  },
  files: [
    'dist/**/*',
    'dist-electron/**/*',
    'build/icon.ico',
  ],
  asar: true,
  win: {
    target: ['nsis', 'portable'],
    icon: 'build/icon.ico',
  },
  publish: [
    {
      provider: 'github',
      owner: 'Mayank4543',
      repo: 'Nex-DesktopA-',
    },
  ],
  nsis: {
    oneClick: false,
    allowToChangeInstallationDirectory: true,
    createDesktopShortcut: true,
    createStartMenuShortcut: true,
    artifactName: 'Nexa-AI-Assistant-setup.${ext}',
  },
  portable: {
    artifactName: 'Nexa-AI-Assistant-portable.${ext}',
  },
};
