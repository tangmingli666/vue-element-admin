import variables from '@/styles/element-variables.scss'
import defaultSettings from '@/settings'

const { 
  showSettings, 
  tagsView, 
  fixedHeader, 
  sidebarLogo,
  sidebarPosition,
  showBreadcrumb,
  showNotification,
  showSearchBox,
  showUserCenter,
  showThemeSwitch,
  cardSize,
  rememberTableColumnWidth,
  rememberWindowState,
  rememberFormInputHistory,
  customTheme,
  darkMode,
  responsive
} = defaultSettings

const state = {
  theme: variables.theme,
  showSettings: showSettings,
  tagsView: tagsView,
  fixedHeader: fixedHeader,
  sidebarLogo: sidebarLogo,
  sidebarPosition: sidebarPosition,
  showBreadcrumb: showBreadcrumb,
  showNotification: showNotification,
  showSearchBox: showSearchBox,
  showUserCenter: showUserCenter,
  showThemeSwitch: showThemeSwitch,
  cardSize: cardSize,
  rememberTableColumnWidth: rememberTableColumnWidth,
  rememberWindowState: rememberWindowState,
  rememberFormInputHistory: rememberFormInputHistory,
  customTheme: customTheme,
  darkMode: darkMode,
  responsive: responsive
}

const mutations = {
  CHANGE_SETTING: (state, { key, value }) => {
    // eslint-disable-next-line no-prototype-builtins
    if (state.hasOwnProperty(key)) {
      state[key] = value
    }
  },
  UPDATE_CUSTOM_THEME: (state, { key, value }) => {
    if (state.customTheme.hasOwnProperty(key)) {
      state.customTheme[key] = value
    }
  },
  UPDATE_DARK_MODE: (state, { key, value }) => {
    if (state.darkMode.hasOwnProperty(key)) {
      state.darkMode[key] = value
    }
  }
}

const actions = {
  changeSetting({ commit }, data) {
    commit('CHANGE_SETTING', data)
  },
  updateCustomTheme({ commit }, data) {
    commit('UPDATE_CUSTOM_THEME', data)
  },
  updateDarkMode({ commit }, data) {
    commit('UPDATE_DARK_MODE', data)
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}

