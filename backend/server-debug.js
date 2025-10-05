console.log("Step 0: server-debug loaded");

(async () => {
  try {
    const express = await import("express");
    console.log("Step 1: express loaded");

    const mongoose = await import("mongoose");
    console.log("Step 2: mongoose loaded");

    const logger = await import("./config/logger.js");
    console.log("Step 3: logger loaded");

    // You can stop here or continue loading routes dynamically if needed
  } catch (err) {
    console.error("Module import failed:", err);
  }
})();
