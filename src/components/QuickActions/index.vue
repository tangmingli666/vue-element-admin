<template>
  <div class="quick-actions-container">
    <!-- 全局快捷键设置面板 -->
    <div v-if="showShortcutsPanel" class="shortcuts-panel-overlay" @click="toggleShortcutsPanel">
      <div class="shortcuts-panel" @click.stop>
        <div class="shortcuts-panel-header">
          <span class="title">全局快捷键设置</span>
          <el-icon class="close-btn" @click="toggleShortcutsPanel"><i class="el-icon-close"></i></el-icon>
        </div>
        <div class="shortcuts-panel-content">
          <el-form :model="shortcuts" label-position="top">
            <el-form-item label="全局搜索">
              <el-input
                v-model="shortcuts.globalSearch"
                placeholder="例如：Ctrl+F"
                @input="validateShortcut"
              />
            </el-form-item>
            <el-form-item label="切换到第一个窗口">
              <el-input
                v-model="shortcuts.switchToWindow1"
                placeholder="例如：Ctrl+1"
                @input="validateShortcut"
              />
            </el-form-item>
            <el-form-item label="切换到第二个窗口">
              <el-input
                v-model="shortcuts.switchToWindow2"
                placeholder="例如：Ctrl+2"
                @input="validateShortcut"
              />
            </el-form-item>
            <el-form-item label="保存当前页面">
              <el-input
                v-model="shortcuts.saveCurrentPage"
                placeholder="例如：Ctrl+S"
                @input="validateShortcut"
              />
            </el-form-item>
            <el-form-item label="刷新当前页面">
              <el-input
                v-model="shortcuts.refreshCurrentPage"
                placeholder="例如：Ctrl+R"
                @input="validateShortcut"
              />
            </el-form-item>
            <el-form-item label="返回首页">
              <el-input
                v-model="shortcuts.goToHome"
                placeholder="例如：Ctrl+H"
                @input="validateShortcut"
              />
            </el-form-item>
            <el-form-item label="清理缓存">
              <el-input
                v-model="shortcuts.clearCache"
                placeholder="例如：Ctrl+Shift+C"
                @input="validateShortcut"
              />
            </el-form-item>
            <el-form-item label="切换主题">
              <el-input
                v-model="shortcuts.toggleTheme"
                placeholder="例如：Ctrl+T"
                @input="validateShortcut"
              />
            </el-form-item>
          </el-form>
        </div>
        <div class="shortcuts-panel-footer">
          <el-button @click="resetShortcuts">恢复默认</el-button>
          <el-button type="primary" @click="saveShortcuts">保存设置</el-button>
        </div>
      </div>
    </div>
    
    <!-- 右下角悬浮快捷菜单 -->
    <div class="quick-menu-container">
      <div class="quick-menu-trigger" @click="toggleQuickMenu">
        <el-icon><i class="el-icon-magic-stick"></i></el-icon>
      </div>
      
      <div v-if="showQuickMenu" class="quick-menu-panel">
        <div 
          v-for="item in quickMenuItems" 
          :key="item.id"
          class="quick-menu-item"
          @click="executeQuickMenuItem(item)"
          :class="{ 'disabled': !item.enabled }"
        >
          <el-icon class="menu-item-icon"><i :class="item.icon" /></el-icon>
          <span class="menu-item-text">{{ item.name }}</span>
          <span v-if="item.shortcut" class="menu-item-shortcut">{{ item.shortcut }}</span>
        </div>
        
        <div class="quick-menu-divider"></div>
        
        <div class="quick-menu-item" @click="toggleShortcutsPanel">
          <el-icon class="menu-item-icon"><i class="el-icon-setting"></i></el-icon>
          <span class="menu-item-text">快捷键设置</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'QuickActions',
  data() {
    return {
      showQuickMenu: false,
      showShortcutsPanel: false,
      shortcuts: {
        globalSearch: 'Ctrl+F',
        switchToWindow1: 'Ctrl+1',
        switchToWindow2: 'Ctrl+2',
        saveCurrentPage: 'Ctrl+S',
        refreshCurrentPage: 'Ctrl+R',
        goToHome: 'Ctrl+H',
        clearCache: 'Ctrl+Shift+C',
        toggleTheme: 'Ctrl+T'
      },
      quickMenuItems: [
        { id: 'home', name: '首页', icon: 'el-icon-house', enabled: true, action: 'goToHome' },
        { id: 'refresh', name: '刷新', icon: 'el-icon-refresh', enabled: true, action: 'refreshCurrentPage' },
        { id: 'clearCache', name: '清理缓存', icon: 'el-icon-delete', enabled: true, action: 'clearCache' },
        { id: 'toggleTheme', name: '切换主题', icon: 'el-icon-color', enabled: true, action: 'toggleTheme' },
        { id: 'settings', name: '设置', icon: 'el-icon-setting', enabled: true, action: 'openSettings' }
      ]
    }
  },
  mounted() {
    // 加载保存的快捷键设置
    this.loadShortcuts()
    
    // 注册全局快捷键事件监听
    document.addEventListener('keydown', this.handleKeyDown)
  },
  beforeDestroy() {
    // 移除全局快捷键事件监听
    document.removeEventListener('keydown', this.handleKeyDown)
  },
  methods: {
    toggleQuickMenu() {
      this.showQuickMenu = !this.showQuickMenu
    },
    toggleShortcutsPanel() {
      this.showShortcutsPanel = !this.showShortcutsPanel
    },
    executeQuickMenuItem(item) {
      if (item.enabled && this[item.action]) {
        this[item.action]()
        this.showQuickMenu = false
      }
    },
    // 快捷键处理
    handleKeyDown(e) {
      // 构建快捷键字符串
      let shortcut = ''
      if (e.ctrlKey) shortcut += 'Ctrl+'
      if (e.altKey) shortcut += 'Alt+'
      if (e.shiftKey) shortcut += 'Shift+'
      shortcut += e.key.toUpperCase()
      
      // 找到匹配的快捷键操作
      const actionMap = {
        [this.shortcuts.globalSearch]: 'showGlobalSearch',
        [this.shortcuts.switchToWindow1]: 'switchToWindow1',
        [this.shortcuts.switchToWindow2]: 'switchToWindow2',
        [this.shortcuts.saveCurrentPage]: 'saveCurrentPage',
        [this.shortcuts.refreshCurrentPage]: 'refreshCurrentPage',
        [this.shortcuts.goToHome]: 'goToHome',
        [this.shortcuts.clearCache]: 'clearCache',
        [this.shortcuts.toggleTheme]: 'toggleTheme'
      }
      
      const action = actionMap[shortcut]
      if (action && this[action]) {
        e.preventDefault()
        this[action]()
      }
    },
    // 验证快捷键格式
    validateShortcut(e) {
      const value = e.target.value
      // 简单验证快捷键格式，确保包含Ctrl/Alt/Shift和字母/数字
      const regex = /^(Ctrl|Alt|Shift)\+([A-Za-z0-9])+$/i
      if (value && !regex.test(value)) {
        this.$message.warning('快捷键格式不正确，请使用Ctrl/Alt/Shift+字母/数字的形式')
        e.target.value = this.shortcuts[e.target.name] || ''
      }
    },
    // 加载保存的快捷键设置
    loadShortcuts() {
      const savedShortcuts = localStorage.getItem('quickActions.shortcuts')
      if (savedShortcuts) {
        this.shortcuts = JSON.parse(savedShortcuts)
        
        // 更新快捷菜单中的快捷键显示
        this.updateQuickMenuShortcuts()
      }
    },
    // 保存快捷键设置
    saveShortcuts() {
      localStorage.setItem('quickActions.shortcuts', JSON.stringify(this.shortcuts))
      this.$message.success('快捷键设置已保存')
      this.toggleShortcutsPanel()
      
      // 更新快捷菜单中的快捷键显示
      this.updateQuickMenuShortcuts()
    },
    // 恢复默认快捷键
    resetShortcuts() {
      this.shortcuts = {
        globalSearch: 'Ctrl+F',
        switchToWindow1: 'Ctrl+1',
        switchToWindow2: 'Ctrl+2',
        saveCurrentPage: 'Ctrl+S',
        refreshCurrentPage: 'Ctrl+R',
        goToHome: 'Ctrl+H',
        clearCache: 'Ctrl+Shift+C',
        toggleTheme: 'Ctrl+T'
      }
      this.$message.info('快捷键已恢复默认设置')
      
      // 更新快捷菜单中的快捷键显示
      this.updateQuickMenuShortcuts()
    },
    // 更新快捷菜单中的快捷键显示
    updateQuickMenuShortcuts() {
      const shortcutMap = {
        goToHome: this.shortcuts.goToHome,
        refreshCurrentPage: this.shortcuts.refreshCurrentPage,
        clearCache: this.shortcuts.clearCache,
        toggleTheme: this.shortcuts.toggleTheme
      }
      
      this.quickMenuItems.forEach(item => {
        if (shortcutMap[item.action]) {
          item.shortcut = shortcutMap[item.action]
        }
      })
    },
    // 快捷操作实现
    showGlobalSearch() {
      this.$message.info('全局搜索功能尚未实现')
      // 这里可以集成现有的搜索组件或实现新的搜索功能
    },
    switchToWindow1() {
      this.switchToWindow(0)
    },
    switchToWindow2() {
      this.switchToWindow(1)
    },
    switchToWindow(index) {
      const visitedViews = this.$store.state.tagsView.visitedViews
      if (visitedViews.length > index) {
        this.$router.push(visitedViews[index].fullPath)
      } else {
        this.$message.warning('没有找到对应的窗口')
      }
    },
    saveCurrentPage() {
      // 触发当前页面的保存事件
      this.$bus.emit('quick-actions:save-current-page')
      this.$message.success('已触发当前页面保存')
    },
    refreshCurrentPage() {
      this.$store.dispatch('tagsView/delCachedView', this.$route).then(() => {
        const { fullPath } = this.$route
        this.$nextTick(() => {
          this.$router.replace({
            path: '/redirect' + fullPath
          })
        })
      })
    },
    goToHome() {
      this.$router.push('/dashboard')
    },
    clearCache() {
      this.$confirm('确定要清理所有缓存吗？这将清除所有已缓存的页面数据。', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 清除标签页缓存
        this.$store.dispatch('tagsView/delAllCachedViews')
        
        // 清除其他可能的缓存
        localStorage.clear()
        
        this.$message.success('缓存已清理，页面将刷新')
        
        // 刷新页面
        setTimeout(() => {
          window.location.reload()
        }, 1000)
      }).catch(() => {
        // 用户取消操作
      })
    },
    toggleTheme() {
      // 切换主题功能
      const currentTheme = this.$store.state.settings.theme
      const themes = ['#409EFF', '#67C23A', '#E6A23C', '#F56C6C', '#909399']
      const currentIndex = themes.indexOf(currentTheme)
      const nextIndex = (currentIndex + 1) % themes.length
      
      this.$store.dispatch('settings/changeSetting', {
        key: 'theme',
        value: themes[nextIndex]
      })
      
      this.$message.success(`已切换到${themes[nextIndex]}主题`)
    },
    openSettings() {
      // 打开设置面板
      this.$bus.emit('open-setting-drawer')
    }
  }
}
</script>

<style lang="scss" scoped>
.quick-actions-container {
  position: fixed;
  bottom: 90px;
  right: 20px;
  z-index: 2999;
}

/* 快捷菜单样式 */
.quick-menu-container {
  position: relative;
}

.quick-menu-trigger {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: #67C23A;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  transition: all 0.3s;
  position: relative;
  z-index: 1;
  
  &:hover {
    background-color: #85ce61;
    transform: scale(1.1);
  }
}

.quick-menu-panel {
  position: absolute;
  bottom: 60px;
  right: 0;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  width: 300px;
  max-height: 400px;
  overflow-y: auto;
  z-index: 0;
  
  // 使用CSS动画实现弹出效果
  animation: slideUp 0.3s ease-out forwards;
  opacity: 0;
  transform: translateY(20px);
  
  @keyframes slideUp {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
}

.quick-menu-item {
  display: flex;
  align-items: center;
  padding: 12px 15px;
  cursor: pointer;
  transition: background-color 0.2s;
  border-bottom: 1px solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover {
    background-color: #f5f7fa;
  }
  
  &.disabled {
    color: #c0c4cc;
    cursor: not-allowed;
    
    &:hover {
      background-color: white;
    }
  }
  
  .menu-item-icon {
    margin-right: 12px;
    color: #67C23A;
    font-size: 18px;
  }
  
  .menu-item-text {
    flex: 1;
    font-size: 14px;
  }
  
  .menu-item-shortcut {
    font-size: 12px;
    color: #909399;
    background-color: #f5f7fa;
    padding: 2px 6px;
    border-radius: 3px;
  }
}

.quick-menu-divider {
  height: 1px;
  background-color: #f0f0f0;
  margin: 5px 0;
}

/* 快捷键设置面板样式 */
.shortcuts-panel-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3000;
}

.shortcuts-panel {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  width: 500px;
  max-height: 80vh;
  overflow-y: auto;
}

.shortcuts-panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #f0f0f0;
  font-weight: bold;
  font-size: 16px;
  
  .close-btn {
    cursor: pointer;
    &:hover {
      color: #67C23A;
    }
  }
}

.shortcuts-panel-content {
  padding: 20px;
}

.shortcuts-panel-footer {
  display: flex;
  justify-content: flex-end;
  padding: 16px 20px;
  border-top: 1px solid #f0f0f0;
  
  .el-button {
    margin-left: 10px;
  }
}
</style>