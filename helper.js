// An useEffect example with proper cleanup to prevent memory leaks

useEffect(() => {
  const controller = new AbortController();

  async function fetchUserData() {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
        { signal: controller.signal },
      );
      const data = await response.json();
      console.log("users:", data);
    } catch (error) {
      console.error("users error:", error);
    }
  }

  fetchUserData();

  return () => {
    controller.abort();
  };
}, []);
