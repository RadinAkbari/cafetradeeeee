/*
 * script.js
 * Injects TradingView mini charts and a Market Overview widget with live data.
 */

// Helper to create a mini chart widget in a given container
function createMiniChart(containerId, options) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const wrapper = document.createElement('div');
  wrapper.className = 'tradingview-widget-container';
  const widgetDiv = document.createElement('div');
  widgetDiv.className = 'tradingview-widget-container__widget';
  wrapper.appendChild(widgetDiv);
  container.appendChild(wrapper);

  const script = document.createElement('script');
  script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js';
  script.type = 'text/javascript';
  script.async = true;

  const config = {
    symbol: options.symbol,
    width: '100%',
    height: '100%',
    locale: 'en',
    dateRange: '1D',
    colorTheme: 'dark',
    trendLineColor: options.trendLineColor,
    underLineColor: options.underLineColor,
    underLineBottomColor: options.underLineBottomColor,
    isTransparent: false,
    autosize: true,
    largeChartUrl: '',
    noTimeScale: true
  };
  script.innerHTML = JSON.stringify(config, null, 2);
  wrapper.appendChild(script);
}

// Create all mini charts
function initMiniCharts() {
  const charts = [
    {
      id: 'chart-1',
      symbol: 'FX:EURUSD',
      trendLineColor: 'rgba(0, 255, 127, 1)',
      underLineColor: 'rgba(0, 255, 127, 0.4)',
      underLineBottomColor: 'rgba(0, 255, 127, 0)'
    },
    {
      id: 'chart-2',
      symbol: 'TVC:GOLD',
      trendLineColor: 'rgba(0, 255, 127, 1)',
      underLineColor: 'rgba(0, 255, 127, 0.4)',
      underLineBottomColor: 'rgba(0, 255, 127, 0)'
    },
    {
      id: 'chart-3',
      symbol: 'BITSTAMP:BTCUSD',
      trendLineColor: 'rgba(239, 83, 80, 1)',
      underLineColor: 'rgba(239, 83, 80, 0.4)',
      underLineBottomColor: 'rgba(239, 83, 80, 0)'
    },
    {
      id: 'chart-4',
      symbol: 'TVC:USOIL',
      trendLineColor: 'rgba(239, 83, 80, 1)',
      underLineColor: 'rgba(239, 83, 80, 0.4)',
      underLineBottomColor: 'rgba(239, 83, 80, 0)'
    }
  ];
  charts.forEach(cfg => createMiniChart(cfg.id, cfg));
}

// Market Overview watchlist (charts disabled; clean list)
function createMarketOverview() {
  const container = document.getElementById('watchlist-widget');
  if (!container) return;

  const wrapper = document.createElement('div');
  wrapper.className = 'tradingview-widget-container';
  const widgetDiv = document.createElement('div');
  widgetDiv.className = 'tradingview-widget-container__widget';
  wrapper.appendChild(widgetDiv);
  container.appendChild(wrapper);

  const script = document.createElement('script');
  script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js';
  script.type = 'text/javascript';
  script.async = true;
  const config = {
    colorTheme: 'dark',
    dateRange: '12M',
    showChart: false,
    locale: 'en',
    width: '100%',
    height: '100%',
    largeChartUrl: '',
    plotLineColorGrowing: 'rgba(0, 221, 114, 1)',
    plotLineColorFalling: 'rgba(232, 74, 95, 1)',
    gridLineColor: 'rgba(42, 46, 57, 0)',
    scaleFontColor: 'rgba(134, 137, 147, 1)',
    belowLineFillColorGrowing: 'rgba(0, 221, 114, 0.05)',
    belowLineFillColorFalling: 'rgba(232, 74, 95, 0.05)',
    symbolActiveColor: 'rgba(0, 221, 114, 0.15)',
    tabs: [
      {
        title: 'Watchlist',
        symbols: [
          { s: 'NASDAQ:NDX' },       // US 100 Index
          { s: 'TVC:DJI' },          // Dow Jones Industrial Average
          { s: 'TVC:USOIL' },        // Crude oil (WTI)
          { s: 'TVC:GOLD' },         // Gold spot price
          { s: 'FX:EURUSD' },        // EUR/USD
          { s: 'FX:USDJPY' },        // USD/JPY
          { s: 'NASDAQ:TSLA' },      // Tesla Inc.
          { s: 'BITSTAMP:BTCUSD' },  // Bitcoin/USD
          { s: 'NASDAQ:AAPL' }       // Apple Inc.
        ]
      }
    ]
  };
  script.innerHTML = JSON.stringify(config, null, 2);
  wrapper.appendChild(script);
}

// Initialise widgets on DOM ready
document.addEventListener('DOMContentLoaded', function () {
  initMiniCharts();
  createMarketOverview();
});
