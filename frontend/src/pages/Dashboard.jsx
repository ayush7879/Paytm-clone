import { useEffect, useState } from "react";
import { AppBar } from "../components/AppBar";
import { Balance } from "../components/Balance";
import { UserComponent } from "../components/UserComponent";
import axios from "axios";
import { useSearchParams } from "react-router-dom";
import ReactLoading from "react-loading";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config";
export const Dashboard = () => {
  const navigate = useNavigate();
  const [balance, setBalance] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const userId = searchParams.get("userId");
  useEffect(() => {
    setIsLoading(true);
    if (
      localStorage.getItem("token") == null ||
      localStorage.getItem("token") == undefined
    ) {
      setIsLoading(false);
      navigate("/signin");
    }
    const fetchBalance = async (userId) => {
      const response = await axios.get(
        `${API_BASE_URL}/api/v1/account/balance?userId=` + userId,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );
      if (response.data.balance != null) {
        const abs = Math.abs(parseInt(response.data.balance));
        setBalance(abs);
        setIsLoading(false);
      }
      setIsLoading(false);
    };
    fetchBalance(userId);
  }, [userId]);
  return (
    <div
      className="h-screen"
      style={{
        backgroundColor: "black",
        //93e857
      }}
    >
      {!isLoading && (
        <>
          <div>
            <AppBar name={userId} />
            <Balance value={balance} />
            <UserComponent username={userId} />
          </div>
          <footer className="mt-6 flex justify-center pb-4">
            <div className="w-full max-w-3xl px-4">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/4/42/Paytm_logo.png"
                alt="Paytm footer"
                className="rounded-xl w-full object-cover fade-in-image"
              />
            </div>
          </footer>
        </>
      )}
      {isLoading && (
        <div className="flex flex-col justify-center items-center h-screen">
          <ReactLoading type="bars" color="#00000" height={100} width={100} />
        </div>
      )}
    </div>
  );
};
