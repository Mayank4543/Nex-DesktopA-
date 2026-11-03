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
  ],
  asar: true,
  win: {
    target: ['nsis', 'portable'],
    signAndEditExecutable: false,
  },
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
