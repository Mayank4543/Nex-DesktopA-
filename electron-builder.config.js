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
  win: {
    target: ['nsis', 'portable'],
    signAndEditExecutable: false,
  },
  nsis: {
    oneClick: false,
    allowToChangeInstallationDirectory: true,
    createDesktopShortcut: true,
    createStartMenuShortcut: true,
    artifactName: '${productName}-${version}-setup.${ext}',
  },
  portable: {
    artifactName: '${productName}-${version}-portable.${ext}',
  },
};
