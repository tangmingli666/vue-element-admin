module.exports = {
  title: 'Vue Element Admin',

  /**
   * @type {boolean} true | false
   * @description Whether show the settings right-panel
   */
  showSettings: true,

  /**
   * @type {boolean} true | false
   * @description Whether need tagsView
   */
  tagsView: true,

  /**
   * @type {boolean} true | false
   * @description Whether fix the header
   */
  fixedHeader: false,

  /**
   * @type {boolean} true | false
   * @description Whether show the logo in sidebar
   */
  sidebarLogo: false,

  /**
   * @type {string | array} 'production' | ['production', 'development']
   * @description Need show err logs component.
   * The default is only used in the production env
   * If you want to also use it in dev, you can pass ['production', 'development']
   */
  errorLog: 'production',

  /**
   * @type {string} left | right
   * @description Sidebar position
   */
  sidebarPosition: 'left',

  /**
   * @type {boolean} true | false
   * @description Whether show breadcrumb
   */
  showBreadcrumb: true,

  /**
   * @type {boolean} true | false
   * @description Whether show notification
   */
  showNotification: true,

  /**
   * @type {boolean} true | false
   * @description Whether show search box
   */
  showSearchBox: true,

  /**
   * @type {boolean} true | false
   * @description Whether show user center
   */
  showUserCenter: true,

  /**
   * @type {boolean} true | false
   * @description Whether show theme switch
   */
  showThemeSwitch: true,

  /**
   * @type {string} small | medium | large
   * @description Content card size
   */
  cardSize: 'medium',

  /**
   * @type {boolean} true | false
   * @description Whether remember table column width
   */
  rememberTableColumnWidth: true,

  /**
   * @type {boolean} true | false
   * @description Whether remember window state
   */
  rememberWindowState: true,

  /**
   * @type {boolean} true | false
   * @description Whether remember form input history
   */
  rememberFormInputHistory: true,

  /**
   * @type {object} custom theme colors
   */
  customTheme: {
    primaryColor: '#409EFF',
    successColor: '#67C23A',
    warningColor: '#E6A23C',
    dangerColor: '#F56C6C',
    infoColor: '#909399',
    textColor: '#303133',
    textColorSecondary: '#606266',
    backgroundColor: '#FFFFFF',
    borderColor: '#DCDFE6',
    borderColorLight: '#E4E7ED',
    borderColorLighter: '#EBEEF5',
    fillColor: '#F5F7FA',
    fillColorLight: '#F2F3F5',
    fillColorLighter: '#FAFAFA'
  },

  /**
   * @type {object} dark mode settings
   */
  darkMode: {
    enabled: false,
    textContrast: 'medium',
    cardShadow: 'medium',
    borderColor: '#303133'
  },

  /**
   * @type {object} responsive settings
   */
  responsive: {
    largeScreenThreshold: 2560,
    mediumScreenThreshold: 1920,
    smallScreenThreshold: 1024,
    extraSmallScreenThreshold: 768
  }
}
