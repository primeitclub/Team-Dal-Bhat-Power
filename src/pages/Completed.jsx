import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Completed() {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(timer);
          navigate("/rewards");
          return 0;
        }
        return c - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="max-w-md mx-auto text-center py-20">
      <div className="text-6xl mb-6">🎉</div>
      <h1 className="text-3xl font-bold text-gray-900 mb-3">Item Returned!</h1>
      <p className="text-gray-500 mb-2">
        Thank you for helping bring something back to its owner.
      </p>
      <p className="text-gray-400 text-sm mb-8">
        Redirecting to rewards in {countdown}s...
      </p>

      <button
        onClick={() => navigate("/rewards")}
        className="bg-teal-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-teal-700 transition"
      >
        Claim Reward Now →
      </button>
    </div>
  );
}
