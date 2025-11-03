<template>
  <div class="drawer-container">
    <div>
      <h3 class="drawer-title">Page style setting</h3>

      <div class="drawer-item">
        <span>Theme Color</span>
        <theme-picker style="float: right;height: 26px;margin: -3px 8px 0 0;" @change="themeChange" />
      </div>

      <div class="drawer-item">
        <span>Open Tags-View</span>
        <el-switch v-model="tagsView" class="drawer-switch" />
      </div>

      <div class="drawer-item">
        <span>Fixed Header</span>
        <el-switch v-model="fixedHeader" class="drawer-switch" />
      </div>

      <div class="drawer-item">
        <span>Sidebar Logo</span>
        <el-switch v-model="sidebarLogo" class="drawer-switch" />
      </div>

      <div class="drawer-item">
        <span>Sidebar Position</span>
        <el-select v-model="sidebarPosition" class="drawer-select" style="width: 120px; float: right;">
          <el-option label="Left" value="left" />
          <el-option label="Right" value="right" />
        </el-select>
      </div>

      <div class="drawer-item">
        <span>Show Breadcrumb</span>
        <el-switch v-model="showBreadcrumb" class="drawer-switch" />
      </div>

      <div class="drawer-item">
        <span>Show Notification</span>
        <el-switch v-model="showNotification" class="drawer-switch" />
      </div>

      <div class="drawer-item">
        <span>Show Search Box</span>
        <el-switch v-model="showSearchBox" class="drawer-switch" />
      </div>

      <div class="drawer-item">
        <span>Show User Center</span>
        <el-switch v-model="showUserCenter" class="drawer-switch" />
      </div>

      <div class="drawer-item">
        <span>Show Theme Switch</span>
        <el-switch v-model="showThemeSwitch" class="drawer-switch" />
      </div>

      <div class="drawer-item">
        <span>Card Size</span>
        <el-select v-model="cardSize" class="drawer-select" style="width: 120px; float: right;">
          <el-option label="Small" value="small" />
          <el-option label="Medium" value="medium" />
          <el-option label="Large" value="large" />
        </el-select>
      </div>

      <div class="drawer-item">
        <span>Remember Table Column Width</span>
        <el-switch v-model="rememberTableColumnWidth" class="drawer-switch" />
      </div>

      <div class="drawer-item">
        <span>Remember Window State</span>
        <el-switch v-model="rememberWindowState" class="drawer-switch" />
      </div>

      <div class="drawer-item">
        <span>Remember Form Input History</span>
        <el-switch v-model="rememberFormInputHistory" class="drawer-switch" />
      </div>

    </div>
  </div>
</template>

<script>
import ThemePicker from '@/components/ThemePicker'

export default {
  components: { ThemePicker },
  data() {
    return {}
  },
  computed: {
    fixedHeader: {
      get() {
        return this.$store.state.settings.fixedHeader
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'fixedHeader',
          value: val
        })
      }
    },
    tagsView: {
      get() {
        return this.$store.state.settings.tagsView
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'tagsView',
          value: val
        })
      }
    },
    sidebarLogo: {
      get() {
        return this.$store.state.settings.sidebarLogo
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'sidebarLogo',
          value: val
        })
      }
    },
    sidebarPosition: {
      get() {
        return this.$store.state.settings.sidebarPosition
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'sidebarPosition',
          value: val
        })
      }
    },
    showBreadcrumb: {
      get() {
        return this.$store.state.settings.showBreadcrumb
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'showBreadcrumb',
          value: val
        })
      }
    },
    showNotification: {
      get() {
        return this.$store.state.settings.showNotification
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'showNotification',
          value: val
        })
      }
    },
    showSearchBox: {
      get() {
        return this.$store.state.settings.showSearchBox
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'showSearchBox',
          value: val
        })
      }
    },
    showUserCenter: {
      get() {
        return this.$store.state.settings.showUserCenter
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'showUserCenter',
          value: val
        })
      }
    },
    showThemeSwitch: {
      get() {
        return this.$store.state.settings.showThemeSwitch
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'showThemeSwitch',
          value: val
        })
      }
    },
    cardSize: {
      get() {
        return this.$store.state.settings.cardSize
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'cardSize',
          value: val
        })
      }
    },
    rememberTableColumnWidth: {
      get() {
        return this.$store.state.settings.rememberTableColumnWidth
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'rememberTableColumnWidth',
          value: val
        })
      }
    },
    rememberWindowState: {
      get() {
        return this.$store.state.settings.rememberWindowState
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'rememberWindowState',
          value: val
        })
      }
    },
    rememberFormInputHistory: {
      get() {
        return this.$store.state.settings.rememberFormInputHistory
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'rememberFormInputHistory',
          value: val
        })
      }
    }
  },
  methods: {
    themeChange(val) {
      this.$store.dispatch('settings/changeSetting', {
        key: 'theme',
        value: val
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.drawer-container {
  padding: 24px;
  font-size: 14px;
  line-height: 1.5;
  word-wrap: break-word;

  .drawer-title {
    margin-bottom: 12px;
    color: rgba(0, 0, 0, .85);
    font-size: 14px;
    line-height: 22px;
  }

  .drawer-item {
    color: rgba(0, 0, 0, .65);
    font-size: 14px;
    padding: 12px 0;
  }

  .drawer-switch {
    float: right
  }
}
</style>
