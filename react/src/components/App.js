import { useState } from 'react';
import './App.css';

const App = props => {
    const [formData, setFormData] = useState({
        name: "",
        c_name: "",
        c_size: 1,
        sp_size: "XS",
        h_size: "XS"
    });

    const [players, setPlayers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [page, setPage] = useState("home");

    const loadPlayers = () => {
        setLoading(true);
        setErrorMessage("");
        setSuccessMessage("");

        fetch(`/api/v1/players`)
            .then(res => {
                if (!res.ok) {
                    throw new Error("Cannot load players");
                }
                return res.json();
            })
            .then(data => {
                setPlayers(data.players);
                setLoading(false);
            })
            .catch(error => {
                setErrorMessage(error.message);
                setLoading(false);
            });
    };

    const showPlayersPage = () => {
        setPage("players");
        loadPlayers();
    };

    const showHomePage = () => {
        setPage("home");
        setErrorMessage("");
        setSuccessMessage("");
    };

    const postPlayer = event => {
        event.preventDefault();

        setSuccessMessage("");
        setErrorMessage("");

        fetch(`/api/v1/players`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error("Something went wrong");
                }
                return response.json();
            })
            .then(response => {
                setPlayers(currentPlayers => [
                    ...currentPlayers,
                    {
                        id: response.player.id,
                        name: response.player.name,
                        c_name: response.player.c_name,
                        c_size: response.player.c_size,
                        sp_size: response.player.sp_size,
                        h_size: response.player.h_size
                    }
                ]);

                setSuccessMessage("Player added successfully");

                setFormData({
                    name: "",
                    c_name: "",
                    c_size: 1,
                    sp_size: "XS",
                    h_size: "XS"
                });
            })
            .catch(error => setErrorMessage(error.message));
    };

    return (
        <div className="app">
            <h1 className="title">Gear Manager</h1>

            <div className="nav">
                <button onClick={showHomePage}>Home</button>
                <button onClick={showPlayersPage}>View Players</button>
            </div>

            <hr className="divider" />

            {page === "home" && (
                <div className="center-area">
                    <div className="form-box">
                        <h2>Player Equipment Manager</h2>

                        <form onSubmit={postPlayer} className="player-form">
                            <label>
                                Player name:
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={event =>
                                        setFormData({ ...formData, name: event.target.value })
                                    }
                                />
                            </label>

                            <label>
                                Helmet size:
                                <select
                                    value={formData.h_size}
                                    onChange={event =>
                                        setFormData({ ...formData, h_size: event.target.value })
                                    }
                                >
                                    <option value="XS">XS</option>
                                    <option value="S">S</option>
                                    <option value="M">M</option>
                                    <option value="L">L</option>
                                    <option value="XL">XL</option>
                                    <option value="XXL">XXL</option>
                                </select>
                            </label>

                            <label>
                                Shoulder pad size:
                                <select
                                    value={formData.sp_size}
                                    onChange={event =>
                                        setFormData({ ...formData, sp_size: event.target.value })
                                    }
                                >
                                    <option value="XS">XS</option>
                                    <option value="S">S</option>
                                    <option value="M">M</option>
                                    <option value="L">L</option>
                                    <option value="XL">XL</option>
                                    <option value="XXL">XXL</option>
                                </select>
                            </label>

                            <label>
                                Cleat brand:
                                <input
                                    type="text"
                                    value={formData.c_name}
                                    onChange={event =>
                                        setFormData({ ...formData, c_name: event.target.value })
                                    }
                                />
                            </label>

                            <label>
                                Cleat size:
                                <input
                                    type="number"
                                    min="1"
                                    max="15"
                                    value={formData.c_size}
                                    onChange={event =>
                                        setFormData({ ...formData, c_size: Number(event.target.value) })
                                    }
                                />
                            </label>

                            <button type="submit" className="submit-btn">Submit</button>
                        </form>

                        {successMessage && <p className="message">{successMessage}</p>}
                        {errorMessage && <p className="message">{errorMessage}</p>}
                    </div>
                </div>
            )}

            {page === "players" && (
                <div className="center-area">
                    <div className="players-box">
                        <h2>All Players</h2>

                        {loading && <p className="message">Loading players...</p>}
                        {errorMessage && <p className="message">{errorMessage}</p>}

                        {!loading && (
                            <table className="players-table">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Helmet</th>
                                        <th>Pads</th>
                                        <th>Cleat Brand</th>
                                        <th>Cleat Size</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {players.map(player => (
                                        <tr key={player.id}>
                                            <td>{player.name}</td>
                                            <td>{player.h_size}</td>
                                            <td>{player.sp_size}</td>
                                            <td>{player.c_name}</td>
                                            <td>{player.c_size}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default App;