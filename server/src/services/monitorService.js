
const dns = require("dns").promises;
const net = require("net");
const ipaddr = require("ipaddr.js");
const { performance } = require("perf_hooks");

const Monitor = require("../models/Monitor");
const Check = require("../models/Check");

// Check whether an IP address is public
const isPublicIP = (ip) => {
  try {
    if (!net.isIP(ip)) return false;

    const address = ipaddr.process(ip);
    return address.range() === "unicast";
  } catch {
    return false;
  }
};

// Validate URL and DNS addresses
const validatePublicUrl = async (url) => {
  const parsed = new URL(url);

  if (!["http:", "https:"].includes(parsed.protocol)) {
    throw new Error("Only HTTP and HTTPS URLs are allowed");
  }

  if (parsed.username || parsed.password) {
    throw new Error("URLs containing credentials are not allowed");
  }

  const hostname = parsed.hostname
    .toLowerCase()
    .replace(/^\[|\]$/g, "");

  if (
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".local")
  ) {
    throw new Error("Local network URLs are not allowed");
  }

  let addresses;

  if (net.isIP(hostname)) {
    addresses = [{ address: hostname }];
  } else {
    addresses = await dns.lookup(hostname, {
      all: true,
      verbatim: true,
    });
  }

  if (
    addresses.length === 0 ||
    addresses.some(({ address }) => !isPublicIP(address))
  ) {
    throw new Error("Private or non-public IP addresses are not allowed");
  }

  return parsed;
};

// Check website availability
const checkWebsite = async (monitor) => {
  const startTime = performance.now();

  let checkData;

  try {
    const parsedUrl = await validatePublicUrl(monitor.url);

    const response = await fetch(parsedUrl.toString(), {
      method: "GET",
      redirect: "manual",
      signal: AbortSignal.timeout(10000),
    });

    const responseTime = Math.round(
      performance.now() - startTime
    );

    checkData = {
      monitorId: monitor._id,
      status: response.status < 400 ? "UP" : "DOWN",
      responseTime,
      httpStatusCode: response.status,
      errorMessage: null,
      checkedAt: new Date(),
    };
  } catch (error) {
    checkData = {
      monitorId: monitor._id,
      status: "DOWN",
      responseTime: Math.round(
        performance.now() - startTime
      ),
      httpStatusCode: null,
      errorMessage: error.message,
      checkedAt: new Date(),
    };
  }

  await Check.create(checkData);

  await Monitor.findByIdAndUpdate(monitor._id, {
    status: checkData.status,
    lastCheckedAt: checkData.checkedAt,
  });

  console.log(
    `${monitor.name}: ${checkData.status} (${checkData.responseTime} ms)`
  );

  return checkData;
};

module.exports = checkWebsite;
