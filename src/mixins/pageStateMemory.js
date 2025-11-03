import { deepClone } from '@/utils'

export default {
  data() {
    return {
      // 状态记忆相关配置
      stateMemoryConfig: {
        enabled: true, // 是否启用状态记忆
        key: '', // 存储键，默认使用路由路径
        exclude: [], // 需要排除的状态变量
        storage: 'localStorage' // 存储方式：localStorage 或 sessionStorage
      },
      // 初始状态备份
      _initialState: null
    }
  },
  created() {
    // 初始化状态记忆
    if (this.stateMemoryConfig.enabled) {
      this._initializeStateMemory()
    }
  },
  methods: {
    // 初始化状态记忆
    _initializeStateMemory() {
      // 生成存储键
      const key = this.stateMemoryConfig.key || window.location.pathname
      
      // 备份初始状态
      this._initialState = deepClone(this.$data)
      
      // 加载保存的状态
      this._loadSavedState(key)
      
      // 监听路由变化，保存当前状态
      this.$router.afterEach(() => {
        this._saveCurrentState(key)
      })
      
      // 监听组件销毁，保存当前状态
      this.$once('hook:beforeDestroy', () => {
        this._saveCurrentState(key)
      })
    },
    
    // 加载保存的状态
    _loadSavedState(key) {
      try {
        const storage = this._getStorage()
        if (!storage) return
        
        const savedState = storage.getItem(key)
        if (savedState) {
          const parsedState = JSON.parse(savedState)
          
          // 合并保存的状态到当前组件
          this._mergeState(parsedState)
        }
      } catch (error) {
        console.error('Failed to load saved state:', error)
      }
    },
    
    // 保存当前状态
    _saveCurrentState(key) {
      try {
        const storage = this._getStorage()
        if (!storage) return
        
        // 过滤需要保存的状态
        const stateToSave = this._filterState(this.$data)
        
        // 保存到存储
        storage.setItem(key, JSON.stringify(stateToSave))
      } catch (error) {
        console.error('Failed to save current state:', error)
      }
    },
    
    // 获取存储对象
    _getStorage() {
      const storageType = this.stateMemoryConfig.storage
      if (storageType === 'sessionStorage') {
        return window.sessionStorage
      } else {
        return window.localStorage
      }
    },
    
    // 过滤需要保存的状态
    _filterState(state) {
      const exclude = this.stateMemoryConfig.exclude || []
      const filteredState = {}
      
      // 只保存需要的状态变量
      Object.keys(state).forEach(key => {
        // 排除指定的状态变量
        if (exclude.includes(key)) return
        
        // 排除以下划线开头的私有变量
        if (key.startsWith('_')) return
        
        // 排除函数
        if (typeof state[key] === 'function') return
        
        // 保存其他状态变量
        filteredState[key] = deepClone(state[key])
      })
      
      return filteredState
    },
    
    // 合并状态到当前组件
    _mergeState(savedState) {
      if (!savedState) return
      
      // 合并状态
      Object.keys(savedState).forEach(key => {
        // 只合并组件中已存在的状态变量
        if (this.$data.hasOwnProperty(key)) {
          this.$data[key] = deepClone(savedState[key])
        }
      })
      
      // 触发状态恢复后的回调
      if (this.onStateRestored) {
        this.onStateRestored(savedState)
      }
    },
    
    // 重置页面状态到初始状态
    resetPageState() {
      if (this._initialState) {
        // 合并初始状态到当前组件
        this._mergeState(this._initialState)
      }
      
      // 触发状态重置后的回调
      if (this.onStateReset) {
        this.onStateReset()
      }
    },
    
    // 清除保存的页面状态
    clearSavedState() {
      try {
        const key = this.stateMemoryConfig.key || window.location.pathname
        const storage = this._getStorage()
        
        if (storage) {
          storage.removeItem(key)
        }
      } catch (error) {
        console.error('Failed to clear saved state:', error)
      }
    }
  }
}