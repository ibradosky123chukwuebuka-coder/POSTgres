import { useEffect, useState } from 'react'
import './App.css';

const API_URL = "http://localhost:5000/api/tables";
const API_BEST = "http://localhost:5000/api/students/3/banks"


export default function App() {
  const[users, setUsers] = useState([]);
  const[bank, setBank] = useState(null);
  const[bankStatus, setBankStatus] = useState("loading")
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("loading"); 
  const [error, setError] = useState("");
  const [fetchTime, setFetchTime] = useState(null);




  /*for the students table formats*/
  useEffect(() => {
    const t0 = performance.now();
    fetch(API_URL)
    .then((res) => {
      if (!res.ok) throw new Error('HTTP ${res.status}');
      return res.json();
    }) 
    .then((data) => {
      setUsers(data);
      setFiltered(data);
      setFetchTime((performance.now() - t0).toFixed(0));
      setStatus("success");
    })
    .catch((err) => {
      setError(err.message);
      setStatus("error");
    });
  []});


    useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(
      users.filter(
        (u) =>
          u.id?.toLowerCase().includes(q) ||
          u.Name?.toLowerCase().includes(q) ||
        u.Email?.toLowerCase().includes(q) 
      )
    );
  },  [search, users]);





/*for the best student table only*/
useEffect(() => {
    const t0 = performance.now();
    fetch(API_BEST)
    .then((res) => {
      if (!res.ok) throw new Error('HTTP ${res.status}');
      return res.json();
    }) 
    .then((data) => {
      setBank(Array.isArray(data) ? data[0] : data);
      setBankStatus("success");
    })
    .catch(() => {
      setBankStatus("error");
    });
  []});

  
  return (
  <div className='header-left'>
    <header className="">
      <div className="">
        <h1 className="">
          School <span className=""></span> Portal
        </h1>
            <p className="">GET {API_URL}</p>
      </div>
        <div className="">
          {status === "success" ? (
            <>
            <span className="">{users.length}</span>{" "}
            record{users.length !== 1 ? "s" : ""}
            </>
          ): (
            "- records"
          )}
        </div>
    </header>
          

          <div className="search-bar">
            <input type="text" 
            placeholder='Filter by name..' 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className=''/>
          </div>

          <div className="table-wrap">
            <table className=" ">
              <thead>
                <tr>
                  <th className="">ID</th>
                  <th className=""> Name </th>
                    <th className="">Email </th>
                </tr>
              </thead>
              <tbody>
                {status === "loading" && (
                  <tr className='table-body'>
                    <td colSpan={3}>
                      <span className='spinner'/>
                        {error} - is server.js running? 
                    </td>
                  </tr>
                )}

                  {
                    status === "success" &&
                    filtered.map((user, i) => (
                      <tr 
                      key={user.id}
                      className=''
                      style={{animationDelay: '${i * 35}ms'}}>
                        <td className="">{user.id}</td>
                        <td className="">{user.Name}</td>
                        <td className="">{user.Email}</td>

                      </tr>
                    )) }

              </tbody>
            </table>
          </div>
  
        <footer className="">
          <span>
            <span className="dot">     </span>
          </span>
          {fetchTime && <span>{fetchTime}ms</span>}
        </footer>


        <div className="height">
          <table>
            <tr>
              <thead>
              <center>Best Student</center>
               </thead>
            </tr>
            <tbody>
                {
                  bankStatus === "success" && bank && (
                      <div className='bank_Section'>
                        <div> Names</div>
                           <span>{bank.Names}</span>
                          <div> Money</div>
                          <span>
                            {typeof bank.money === "number"
                            ? '$${bank.money.toLocaleString()}': bank.money}
                          </span>
                    </div>
              
              )}
            </tbody>
          </table>
        </div>
  
  </div>
        

);


}


