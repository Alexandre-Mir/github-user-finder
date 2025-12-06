// import { GitHubUser } from "../types/github";
import { Map, Link2, Building2, Linkedin } from "lucide-react";
import "../styles/usercard.css";

const UserCard = () => {
  return (
    <section className="user-card">
      <div className="user-card__image-section">
        <img
          className="user-card__avatar"
          src="https://placehold.co/120"
          alt=""
        />
      </div>
      <div className="user-card__info-section">
        <div className="user-card__infos">
          <h2 className="user-card__name">Nome do Usuário</h2>
          <p className="user-card__date">Joined 23 jan 2023</p>
          <p className="user-card__username">@username</p>
        </div>
        <p className="user-card__bio">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam
          aliquam, qui enim vel iure aliquid! Voluptas cumque molestias laborum,
          blanditiis cum repellendus ad veniam quibusdam nihil totam rerum, ea
          voluptatum!
        </p>
        <div className="user-card__stats">
          <table>
            <thead>
              <th>Repos</th>
              <th>Followers</th>
              <th>Following</th>
            </thead>
            <tbody>
              <tr>
                <td>8</td>
                <td>8</td>
                <td>8</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="user-card__links">
          <a href="">
            <Map size={28} />
            Lugar
          </a>
          <a href="">
            <Link2 size={28} />
            Blog
          </a>

          <a href="">
            <Building2 size={28} />
            Company
          </a>
          <a href="">
            <Linkedin size={28} />
            LinkedIn.com
          </a>
        </div>
      </div>
    </section>
  );
};

export default UserCard;
