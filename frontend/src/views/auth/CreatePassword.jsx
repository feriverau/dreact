import { useState } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import apiInstance from "../../utils/axios";

function CreatePassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const [searchParam] = useSearchParams();
  const otp = searchParam.get("otp");
  const uidb64 = searchParam.get("uidb64");

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (password !== confirmPassword) {
      alert("Password does not match.");
    } else {
      const formdata = new FormData();
      formdata.append("password", password);
      formdata.append("otp", otp);
      formdata.append("uidb64", uidb64);

      try {
        await apiInstance
          .post(`user/password-change/`, formdata)
          .then((res) => {
            console.log(res.data);
            alert("Password changed successfully");
            navigate("/login");
          });
      } catch (error) {
        alert("An error ocurred in the process.");
      }
    }
    setIsLoading(false);
  };

  return (
    <main className="" style={{ marginBottom: 100, marginTop: 50 }}>
      <div className="container">
        {/* Section: Login form */}
        <section className="">
          <div className="row d-flex justify-content-center">
            <div className="col-xl-5 col-md-8">
              <div className="card rounded-5">
                <div className="card-body p-4">
                  <h3 className="text-center">Create New Password</h3>
                  <br />

                  <div className="tab-content">
                    <div
                      className="tab-pane fade show active"
                      id="pills-login"
                      role="tabpanel"
                      aria-labelledby="tab-login"
                    >
                      <form onSubmit={handlePasswordSubmit}>
                        {/* Email input */}
                        <div className="form-outline mb-4">
                          <label className="form-label" htmlFor="loginName">
                            Enter New Password
                          </label>
                          <input
                            type="password"
                            required
                            name="password"
                            value={password}
                            className="form-control"
                            onChange={(e) => setPassword(e.target.value)}
                          />
                        </div>

                        <div className="form-outline mb-4">
                          <label className="form-label" htmlFor="loginName">
                            Confirm New Password
                          </label>
                          <input
                            type="password"
                            required
                            name="confirmPassword"
                            value={confirmPassword}
                            className="form-control"
                            onChange={(e) => setConfirmPassword(e.target.value)}
                          />
                        </div>
                        {isLoading === true ? (
                          <button
                            disabled
                            type="button"
                            className="btn btn-primary btn-rounded w-100 mb-4"
                          >
                            Processing...
                          </button>
                        ) : (
                          <button
                            type="submit"
                            className="btn btn-primary btn-rounded w-100 mb-4"
                          >
                            Save Password <i className="fas fa-check-circle" />
                          </button>
                        )}
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default CreatePassword;
