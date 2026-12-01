// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
let _echartsMod = null
let _echartsPromise = null

export function getEchartsSync() {
  return _echartsMod
}

export function loadEcharts() {
  if (_echartsMod) return Promise.resolve(_echartsMod)
  if (!_echartsPromise) {
    _echartsPromise = import('./echarts_bundle.js').then((m) => {
      _echartsMod = m.echarts
      return _echartsMod
    })
  }
  return _echartsPromise
}
