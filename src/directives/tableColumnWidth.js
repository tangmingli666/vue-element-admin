import Vue from 'vue'

// 表格列宽记忆指令
Vue.directive('table-column-width', {
  inserted(el, binding, vnode) {
    // 获取表格组件
    const table = el.querySelector('.el-table')
    if (!table) return
    
    // 生成唯一的存储键，基于组件名称和路由路径
    const key = `table_column_width_${vnode.componentOptions.name}_${binding.value || window.location.pathname}`
    
    // 加载保存的列宽配置
    const savedColumnWidths = localStorage.getItem(key)
    if (savedColumnWidths) {
      const columnWidths = JSON.parse(savedColumnWidths)
      
      // 等待表格渲染完成后设置列宽
      setTimeout(() => {
        setColumnWidths(table, columnWidths)
      }, 300)
    }
    
    // 监听表格列宽变化事件
    table.addEventListener('column-width-change', handleColumnWidthChange)
    
    // 清理函数
    el._tableColumnWidthCleanup = () => {
      table.removeEventListener('column-width-change', handleColumnWidthChange)
    }
    
    // 处理列宽变化事件
    function handleColumnWidthChange(event) {
      // 获取当前表格的所有列
      const columns = Array.from(table.querySelectorAll('.el-table__header-wrapper th'))
      
      // 收集列宽信息
      const columnWidths = columns.map((column, index) => {
        // 尝试获取列的属性名或索引作为标识符
        let columnKey = ''
        
        // 从列定义中获取column-key属性
        const columnDef = vnode.componentOptions.propsData.columns[index]
        if (columnDef && columnDef['column-key']) {
          columnKey = columnDef['column-key']
        } else if (columnDef && columnDef.prop) {
          columnKey = columnDef.prop
        } else {
          columnKey = `column_${index}`
        }
        
        return {
          key: columnKey,
          width: column.offsetWidth
        }
      })
      
      // 保存列宽配置到localStorage
      localStorage.setItem(key, JSON.stringify(columnWidths))
    }
  },
  unbind(el) {
    // 清理事件监听
    if (el._tableColumnWidthCleanup) {
      el._tableColumnWidthCleanup()
    }
  }
})

// 设置表格列宽
function setColumnWidths(table, columnWidths) {
  if (!table || !columnWidths || columnWidths.length === 0) return
  
  // 获取表格的所有列
  const columns = Array.from(table.querySelectorAll('.el-table__header-wrapper th'))
  
  // 获取表格的列定义
  const tableComponent = table.__vue__
  if (!tableComponent || !tableComponent.columns) return
  
  // 遍历列定义，设置宽度
  tableComponent.columns.forEach((column, index) => {
    // 尝试找到匹配的列宽配置
    let columnKey = ''
    if (column['column-key']) {
      columnKey = column['column-key']
    } else if (column.prop) {
      columnKey = column.prop
    } else {
      columnKey = `column_${index}`
    }
    
    const savedColumn = columnWidths.find(c => c.key === columnKey)
    if (savedColumn && savedColumn.width) {
      // 设置列宽度
      column.width = savedColumn.width
      
      // 更新列的实际宽度
      if (columns[index]) {
        columns[index].style.width = `${savedColumn.width}px`
        columns[index].style.minWidth = `${savedColumn.width}px`
      }
    }
  })
  
  // 通知表格更新布局
  tableComponent.$nextTick(() => {
    tableComponent.doLayout()
  })
}