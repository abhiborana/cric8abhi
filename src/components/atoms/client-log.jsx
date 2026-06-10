"use client";

const ClientLog = ({ data, type = "log", title = "log " }) => {
  console[type](title, data);
  return null;
};

export default ClientLog;
