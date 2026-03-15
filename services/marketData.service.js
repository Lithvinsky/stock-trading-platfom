const axios = require("axios");
const config = require("../config");

const FINNHUB_BASE = "https://finnhub.io/api/v1";
const apiKey = config.finnhubApiKey;

function getHeaders() {
  if (!apiKey) throw new Error("FINNHUB_API_KEY is not set");
  return { "Content-Type": "application/json" };
}

async function fetchQuote(symbol) {
  const { data } = await axios.get(
    `${FINNHUB_BASE}/quote`,
    { params: { symbol: symbol.toUpperCase(), token: apiKey }, headers: getHeaders(), timeout: 10000 }
  );
  return data;
}

async function fetchCompanyProfile(symbol) {
  const { data } = await axios.get(
    `${FINNHUB_BASE}/stock/profile2`,
    { params: { symbol: symbol.toUpperCase(), token: apiKey }, headers: getHeaders(), timeout: 10000 }
  );
  return data;
}

async function fetchSymbolSearch(q) {
  const { data } = await axios.get(
    `${FINNHUB_BASE}/search`,
    { params: { q, token: apiKey }, headers: getHeaders(), timeout: 10000 }
  );
  return data;
}

async function fetchCandle(symbol, resolution, from, to) {
  const { data } = await axios.get(
    `${FINNHUB_BASE}/stock/candle`,
    {
      params: { symbol: symbol.toUpperCase(), resolution, from, to, token: apiKey },
      headers: getHeaders(),
      timeout: 10000,
    }
  );
  return data;
}

async function fetchMarketNews(category) {
  const { data } = await axios.get(
    `${FINNHUB_BASE}/news`,
    {
      params: { category: category || "general", token: apiKey },
      headers: getHeaders(),
      timeout: 10000,
    }
  );
  return data;
}

async function fetchCompanyNews(symbol, from, to) {
  const params = { symbol: symbol.toUpperCase(), token: apiKey };
  if (from) params.from = from;
  if (to) params.to = to;
  const { data } = await axios.get(
    `${FINNHUB_BASE}/company-news`,
    { params, headers: getHeaders(), timeout: 10000 }
  );
  return data;
}

module.exports = {
  fetchQuote,
  fetchCompanyProfile,
  fetchSymbolSearch,
  fetchCandle,
  fetchMarketNews,
  fetchCompanyNews,
};
