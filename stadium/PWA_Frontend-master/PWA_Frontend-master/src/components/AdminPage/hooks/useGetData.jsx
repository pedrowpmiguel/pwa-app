import { useCallback, useEffect, useState } from "react";

export const useGetData = (url = "", pageSize, current) => {
  const [isError, setError] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [data, setData] = useState({
    data: [],
    pagination: {
      current: 1,
      pageSize: 10,
    },
  });

  const fetchingData = useCallback(() => {
    const safePageSize = Number.isFinite(pageSize) && pageSize > 0 ? pageSize : 10;
    const safeCurrent = Number.isFinite(current) && current > 0 ? current : 1;
    const querie =
      `/api/${url}?` +
      new URLSearchParams({
        limit: safePageSize,
        skip: safeCurrent - 1,
      });

    setLoading(true);

    fetch(querie, {
      headers: { Accept: "application/json" },
    })
    .then((response) => response.json())
    .then((response) => {
      const { data = [], pagination } = response;
      const auth = response.auth;

      if (auth) {
        setData({
          data: data,
          pagination: {
            current: safeCurrent,
            pageSize: pagination?.pageSize || safePageSize,
            total: pagination.total || 5,
          },
        });
      }
    })
    .catch((error) => {
      console.error("Error:", error);
      setError(error);
    })
    .finally(() => {
      setLoading(false);
    });
  }, [current, pageSize, url]);

  useEffect(() => {
    fetchingData();
  }, [fetchingData]);

  return {
    data,
    isError,
    isLoading,
    load: fetchingData,
  };
};
