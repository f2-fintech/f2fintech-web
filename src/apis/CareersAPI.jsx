import axios from "axios";

const ENV = import.meta.env;
const ATS_BASE_URL = "https://ats-web-7ysc.onrender.com";
const DEFAULT_ATS_COMPANY_ID = "572691c9-cc32-45be-b82b-13ee432b805b";

export const postCareer = async (data) => {
  const response = await fetch(`${ENV.VITE_BASE_URL}/careers`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to submit career application");
  }

  return await response.json();
};

export function resolveJobStatusLabel(statusId, jobStatuses = []) {
  if (!statusId) return "Open";
  const statusObj = jobStatuses.find(
    (s) => s._id === statusId || s.id === statusId
  );
  if (statusObj) return statusObj.jobStatus;
  if (
    typeof statusId === "string" &&
    !statusId.match(/^[0-9a-fA-F]{24}$/) &&
    !statusId.match(/^[0-9a-fA-F-]{36}$/)
  ) {
    return statusId;
  }
  return "Open";
}

export function stripHtmlToText(rawHtml, maxLen = 140) {
  const clean = String(rawHtml || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!maxLen || clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen).trimEnd()}...`;
}

export async function fetchAtsCareersData({ limit = 30 } = {}) {
  const companyRes = await axios
    .get(`${ATS_BASE_URL}/companies/companies/f2fintech`, { timeout: 6000 })
    .catch(() => ({ data: null }));
  const companyInfo = companyRes?.data || null;
  const companyId =
    companyInfo?._id || companyInfo?.id || DEFAULT_ATS_COMPANY_ID;

  const [jobStatusesRes, appStatusesRes, jobsRes] = await Promise.all([
    axios
      .get(`${ATS_BASE_URL}/job-statuses/all-job-statuses`, {
        headers: { Company_id: companyId },
        timeout: 6000,
      })
      .catch(() => ({ data: {} })),
    axios
      .get(
        `${ATS_BASE_URL}/application-statuses/all-application-statuses?page=1&limit=100`,
        {
          headers: { Company_id: companyId },
          timeout: 6000,
        }
      )
      .catch(() => ({ data: {} })),
    axios.get(
      `${ATS_BASE_URL}/jobs/all-jobs?page=1&limit=${encodeURIComponent(limit)}&search=&status=Open,Filled,Applied`,
      {
        headers: { Company_id: companyId },
        timeout: 8000,
      }
    ),
  ]);

  const jobStatuses =
    jobStatusesRes.data?.jobStatuses || jobStatusesRes.data?.data || [];
  const applicationStatuses =
    appStatusesRes.data?.applicationStatuses ||
    appStatusesRes.data?.data ||
    [];

  const fetchedJobs =
    jobsRes.data?.jobs ||
    jobsRes.data?.data ||
    (Array.isArray(jobsRes.data) ? jobsRes.data : []);

  const jobs = (Array.isArray(fetchedJobs) ? fetchedJobs : []).map((job) => {
    if (!job?.title) return job;
    const capitalizedTitle = String(job.title)
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    return { ...job, title: capitalizedTitle };
  });

  return {
    companyInfo,
    jobStatuses: Array.isArray(jobStatuses) ? jobStatuses : [],
    applicationStatuses: Array.isArray(applicationStatuses)
      ? applicationStatuses
      : [],
    jobs,
  };
}
