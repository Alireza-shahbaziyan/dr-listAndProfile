import { Star } from "lucide-react";
import PropTypes from "prop-types";

function UserInfo({ avatar, name, role, rating, doctor, review }) {
  return (
    <div className="flex items-start gap-3">
      <img src={avatar} alt={name} className="w-10 h-10 md:w-16 md:h-16 rounded-xl" />
      <div className="flex flex-col gap-1 text-right">
        <p className="text-sm font-bold text-text-primary">{role}</p>
        <div className="flex items-center gap-1 mt-1">
          {[...Array(rating)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-star text-star" />
          ))}
        </div>
        <p className=" hidden md:block underline text-sm font-bold md:text-lg text-text-primary mt-4">{doctor}</p>
        <p className=" hidden md:block text-sm text-text-primary text-right mt-2">{review}</p>
      </div>
    </div>
  );
}

UserInfo.propTypes = {
  avatar: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  role: PropTypes.string.isRequired,
  rating: PropTypes.number.isRequired,
  doctor: PropTypes.string.isRequired,
  review: PropTypes.string.isRequired,
};

export default UserInfo;
