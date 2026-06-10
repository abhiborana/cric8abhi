"use client";

const ClientLog = ({ data, type = "log" }) => {
  console[type](data);
  return null;
};

export default ClientLog;
