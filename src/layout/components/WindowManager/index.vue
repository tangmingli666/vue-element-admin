<template>
  <div class="window-manager-container">
    <!-- 窗口管理器悬浮按钮 -->
    <div class="window-manager-trigger" @click="toggleWindowManager">
      <el-icon><i class="el-icon-window"></i></el-icon>
      <span v-if="showBadge" class="window-count-badge">{{ visitedViews.length }}</span>
    </div>
    
    <!-- 窗口管理器面板 -->
    <div v-if="visible" class="window-manager-panel" :style="panelStyle">
      <!-- 头部 -->
      <div class="window-manager-header">
        <span class="title">窗口管理器</span>
        <el-icon class="close-btn" @click="closeWindowManager"><i class="el-icon-close"></i></el-icon>
      </div>
      
      <!-- 搜索框 -->
      <div class="window-manager-search">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索窗口"
          clearable
          size="small"
          prefix-icon="el-icon-search"
          @input="handleSearch"
        />
      </div>
      
      <!-- 主要内容区域 -->
      <div class="window-manager-content">
        <!-- 分组标签页 -->
        <el-tabs v-model="activeTab" type="border-card" size="small">
          <el-tab-pane label="所有窗口" name="all">
            <!-- 窗口列表 -->
            <div class="window-list">
              <div 
                v-for="view in filteredViews" 
                :key="view.path"
                :class="['window-item', { 'active': isActive(view) }]"
                @click="switchToView(view)"
              >
                <div class="window-item-content">
                  <el-icon class="window-icon"><i :class="view.meta.icon || 'el-icon-document'" /></el-icon>
                  <span class="window-title">{{ view.title }}</span>
                </div>
                <div class="window-item-actions">
                  <el-icon 
                    class="action-btn refresh-btn" 
                    @click.stop="refreshView(view)"
                    title="刷新"
                  >
                    <i class="el-icon-refresh"></i>
                  </el-icon>
                  <el-icon 
                    v-if="!isAffix(view)" 
                    class="action-btn close-btn" 
                    @click.stop="closeView(view)"
                    title="关闭"
                  >
                    <i class="el-icon-close"></i>
                  </el-icon>
                </div>
              </div>
            </div>
          </el-tab-pane>
          
          <!-- 分组管理 -->
          <el-tab-pane label="分组管理" name="groups">
            <div class="groups-container">
              <!-- 分组列表 -->
              <div class="group-list">
                <div 
                  v-for="group in windowGroups" 
                  :key="group.id"
                  class="group-item"
                >
                  <div class="group-header">
                    <div class="group-name" @click="expandGroup(group.id)">
                      <el-icon :class="['group-icon', { 'expanded': expandedGroups.includes(group.id) }]">
                        <i class="el-icon-arrow-right"></i>
                      </el-icon>
                      <span>{{ group.name }}</span>
                    </div>
                    <div class="group-actions">
                      <el-icon 
                        class="action-btn edit-btn" 
                        @click.stop="editGroup(group)"
                        title="编辑"
                      >
                        <i class="el-icon-edit"></i>
                      </el-icon>
                      <el-icon 
                        class="action-btn delete-btn" 
                        @click.stop="deleteGroup(group.id)"
                        title="删除"
                      >
                        <i class="el-icon-delete"></i>
                      </el-icon>
                    </div>
                  </div>
                  
                  <!-- 分组内的窗口列表 -->
                  <div 
                    v-if="expandedGroups.includes(group.id)" 
                    class="group-window-list"
                  >
                    <div 
                      v-for="view in group.views" 
                      :key="view.path"
                      class="group-window-item"
                      @click="switchToView(view)"
                    >
                      <span class="window-title">{{ view.title }}</span>
                      <el-icon 
                        class="action-btn remove-btn" 
                        @click.stop="removeFromGroup(group.id, view.path)"
                        title="移除"
                      >
                        <i class="el-icon-minus"></i>
                      </el-icon>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- 新增分组按钮 -->
              <div class="add-group-btn" @click="showAddGroupDialog">
                <el-icon><i class="el-icon-plus"></i></el-icon>
                <span>新增分组</span>
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
      
      <!-- 底部操作按钮 -->
      <div class="window-manager-footer">
        <el-button size="small" type="primary" @click="newWindow">新建窗口</el-button>
        <el-button size="small" @click="refreshAllViews">全部刷新</el-button>
        <el-button size="small" @click="closeAllViews">全部关闭</el-button>
      </div>
    </div>
    
    <!-- 新增/编辑分组对话框 -->
    <el-dialog
      v-model="groupDialogVisible"
      :title="isEditGroup ? '编辑分组' : '新增分组'"
      width="400px"
    >
      <el-form :model="groupForm" label-width="80px">
        <el-form-item label="分组名称">
          <el-input v-model="groupForm.name" placeholder="请输入分组名称" />
        </el-form-item>
        <el-form-item label="包含窗口">
          <el-select
            v-model="groupForm.viewPaths"
            multiple
            placeholder="请选择窗口"
            style="width: 100%"
          >
            <el-option
              v-for="view in visitedViews"
              :key="view.path"
              :label="view.title"
              :value="view.path"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="groupDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveGroup">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'WindowManager',
  data() {
    return {
      visible: false,
      searchKeyword: '',
      activeTab: 'all',
      showBadge: true,
      expandedGroups: [], // 展开的分组ID列表
      groupDialogVisible: false,
      isEditGroup: false,
      groupForm: {
        id: null,
        name: '',
        viewPaths: []
      }
    }
  },
  computed: {
    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    },
    windowGroups() {
      return this.$store.state.tagsView.windowGroups
    },
    filteredViews() {
      if (!this.searchKeyword) {
        return this.visitedViews
      }
      return this.visitedViews.filter(view => 
        view.title.toLowerCase().includes(this.searchKeyword.toLowerCase()) ||
        view.path.toLowerCase().includes(this.searchKeyword.toLowerCase())
      )
    },
    panelStyle() {
      const triggerRect = this.$refs.trigger.getBoundingClientRect()
      const panelWidth = 400
      const panelHeight = 500
      
      // 计算面板位置，避免超出视口
      let left = triggerRect.right + 10
      if (left + panelWidth > window.innerWidth) {
        left = triggerRect.left - panelWidth - 10
      }
      
      let top = triggerRect.top
      if (top + panelHeight > window.innerHeight) {
        top = window.innerHeight - panelHeight
      }
      
      return {
        left: `${left}px`,
        top: `${top}px`,
        width: `${panelWidth}px`,
        height: `${panelHeight}px`
      }
    }
  },
  watch: {
    'visitedViews.length'(newVal) {
      this.showBadge = newVal > 0
    }
  },
  mounted() {
    // 初始化时尝试恢复窗口状态
    this.restoreWindowState()
    
    // 监听窗口关闭事件，保存窗口状态
    window.addEventListener('beforeunload', this.saveAllWindowState)
  },
  beforeDestroy() {
    window.removeEventListener('beforeunload', this.saveAllWindowState)
  },
  methods: {
    toggleWindowManager() {
      this.visible = !this.visible
      if (this.visible) {
        this.searchKeyword = ''
        this.handleSearch()
      }
    },
    closeWindowManager() {
      this.visible = false
    },
    handleSearch() {
      // 搜索逻辑已在computed中实现
    },
    isActive(view) {
      return view.path === this.$route.path
    },
    isAffix(view) {
      return view.meta && view.meta.affix
    },
    switchToView(view) {
      this.$router.push({
        path: view.path,
        query: view.query,
        fullPath: view.fullPath
      })
      this.closeWindowManager()
    },
    refreshView(view) {
      this.$store.dispatch('tagsView/delCachedView', view).then(() => {
        const { fullPath } = view
        this.$nextTick(() => {
          this.$router.replace({
            path: '/redirect' + fullPath
          })
        })
      })
    },
    closeView(view) {
      this.$store.dispatch('tagsView/delView', view).then(({ visitedViews }) => {
        if (this.isActive(view)) {
          this.toLastView(visitedViews, view)
        }
      })
    },
    newWindow() {
      // 默认打开首页作为新窗口
      this.$router.push('/dashboard')
      this.closeWindowManager()
    },
    refreshAllViews() {
      this.visitedViews.forEach(view => {
        this.$store.dispatch('tagsView/delCachedView', view)
      })
      
      // 刷新当前页面
      const { fullPath } = this.$route
      this.$nextTick(() => {
        this.$router.replace({
          path: '/redirect' + fullPath
        })
      })
      
      this.closeWindowManager()
    },
    closeAllViews() {
      this.$store.dispatch('tagsView/delAllViews').then(({ visitedViews }) => {
        if (visitedViews.length === 0) {
          this.$router.push('/')
        }
      })
      this.closeWindowManager()
    },
    toLastView(visitedViews, view) {
      const latestView = visitedViews.slice(-1)[0]
      if (latestView) {
        this.$router.push(latestView.fullPath)
      } else {
        if (view.name === 'Dashboard') {
          this.$router.replace({ path: '/redirect' + view.fullPath })
        } else {
          this.$router.push('/')
        }
      }
    },
    // 分组管理相关方法
    expandGroup(groupId) {
      if (this.expandedGroups.includes(groupId)) {
        this.expandedGroups = this.expandedGroups.filter(id => id !== groupId)
      } else {
        this.expandedGroups.push(groupId)
      }
    },
    showAddGroupDialog() {
      this.isEditGroup = false
      this.groupForm = {
        id: null,
        name: '',
        viewPaths: []
      }
      this.groupDialogVisible = true
    },
    editGroup(group) {
      this.isEditGroup = true
      this.groupForm = {
        id: group.id,
        name: group.name,
        viewPaths: group.views.map(view => view.path)
      }
      this.groupDialogVisible = true
    },
    saveGroup() {
      if (!this.groupForm.name.trim()) {
        this.$message.error('请输入分组名称')
        return
      }
      
      const groupViews = this.visitedViews.filter(view => 
        this.groupForm.viewPaths.includes(view.path)
      )
      
      const groupData = {
        name: this.groupForm.name,
        views: groupViews
      }
      
      if (this.isEditGroup) {
        groupData.id = this.groupForm.id
        this.$store.dispatch('tagsView/updateWindowGroup', groupData)
      } else {
        groupData.id = Date.now().toString()
        this.$store.dispatch('tagsView/addWindowGroup', groupData)
      }
      
      this.groupDialogVisible = false
      this.$message.success(this.isEditGroup ? '分组编辑成功' : '分组创建成功')
    },
    deleteGroup(groupId) {
      this.$confirm('确定要删除这个分组吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$store.dispatch('tagsView/delWindowGroup', groupId)
        this.$message.success('分组删除成功')
      }).catch(() => {
        // 用户取消操作
      })
    },
    removeFromGroup(groupId, path) {
      const group = this.windowGroups.find(g => g.id === groupId)
      if (group) {
        const updatedViews = group.views.filter(view => view.path !== path)
        this.$store.dispatch('tagsView/updateWindowGroup', {
          id: groupId,
          name: group.name,
          views: updatedViews
        })
        this.$message.success('窗口已从分组中移除')
      }
    },
    // 窗口状态记忆相关方法
    saveWindowState() {
      // 保存当前窗口的状态
      const windowState = {
        scrollTop: document.documentElement.scrollTop || document.body.scrollTop,
        // 可以在这里添加更多需要保存的状态，如筛选条件等
      }
      
      this.$store.dispatch('tagsView/saveWindowState', {
        path: this.$route.path,
        state: windowState
      })
    },
    saveAllWindowState() {
      // 保存所有窗口的状态
      this.saveWindowState()
    },
    restoreWindowState() {
      // 恢复当前窗口的状态
      const windowState = this.$store.state.tagsView.windowState[this.$route.path]
      if (windowState) {
        // 恢复滚动位置
        setTimeout(() => {
          window.scrollTo(0, windowState.scrollTop)
        }, 100)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.window-manager-container {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 3000;
}

.window-manager-trigger {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: #409EFF;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  transition: all 0.3s;
  position: relative;
  
  &:hover {
    background-color: #66b1ff;
    transform: scale(1.1);
  }
  
  .window-count-badge {
    position: absolute;
    top: -5px;
    right: -5px;
    background-color: #f56c6c;
    color: white;
    border-radius: 50%;
    width: 20px;
    height: 20px;
    font-size: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

.window-manager-panel {
  position: absolute;
  background-color: white;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.window-manager-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 15px;
  background-color: #409EFF;
  color: white;
  font-weight: bold;
  
  .close-btn {
    cursor: pointer;
    &:hover {
      opacity: 0.8;
    }
  }
}

.window-manager-search {
  padding: 10px;
  border-bottom: 1px solid #e8e8e8;
}

.window-manager-content {
  flex: 1;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.window-list {
  height: 100%;
  overflow-y: auto;
}

.window-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 15px;
  cursor: pointer;
  border-bottom: 1px solid #f0f0f0;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #f5f7fa;
  }
  
  &.active {
    background-color: #e6f7ff;
    border-left: 3px solid #409EFF;
  }
  
  .window-item-content {
    display: flex;
    align-items: center;
    
    .window-icon {
      margin-right: 8px;
      color: #409EFF;
    }
    
    .window-title {
      font-size: 13px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 250px;
    }
  }
  
  .window-item-actions {
    display: flex;
    align-items: center;
    
    .action-btn {
      margin-left: 5px;
      width: 20px;
      height: 20px;
      border-radius: 3px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s;
      
      &:hover {
        background-color: #e8e8e8;
      }
      
      &.close-btn:hover {
        background-color: #f56c6c;
        color: white;
      }
    }
  }
}

.groups-container {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.group-list {
  flex: 1;
  overflow-y: auto;
}

.group-item {
  border-bottom: 1px solid #f0f0f0;
  
  .group-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 15px;
    cursor: pointer;
    
    &:hover {
      background-color: #f5f7fa;
    }
    
    .group-name {
      display: flex;
      align-items: center;
      
      .group-icon {
        margin-right: 8px;
        transition: transform 0.3s;
        
        &.expanded {
          transform: rotate(90deg);
        }
      }
    }
    
    .group-actions {
      display: flex;
      align-items: center;
      
      .action-btn {
        margin-left: 5px;
        width: 20px;
        height: 20px;
        border-radius: 3px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.2s;
        
        &:hover {
          background-color: #e8e8e8;
        }
        
        &.delete-btn:hover {
          background-color: #f56c6c;
          color: white;
        }
      }
    }
  }
  
  .group-window-list {
    padding-left: 30px;
    border-top: 1px solid #f0f0f0;
    
    .group-window-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 15px;
      cursor: pointer;
      font-size: 12px;
      
      &:hover {
        background-color: #f5f7fa;
      }
      
      .action-btn {
        width: 16px;
        height: 16px;
        border-radius: 3px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.2s;
        
        &:hover {
          background-color: #e8e8e8;
        }
      }
    }
  }
}

.add-group-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  cursor: pointer;
  color: #409EFF;
  border-top: 1px solid #f0f0f0;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #f5f7fa;
  }
  
  .el-icon {
    margin-right: 5px;
  }
}

.window-manager-footer {
  display: flex;
  justify-content: flex-end;
  padding: 10px;
  border-top: 1px solid #e8e8e8;
  
  .el-button {
    margin-left: 5px;
  }
}
</style>