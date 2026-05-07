export const Rating = ({ rating = 5 }) => {
  const stars = [];

  for (let index = 1; index <= 5; index += 1) {
    stars.push(
      <i
        key={index}
        className={`text-lg bi ${index <= rating ? "bi-star-fill" : "bi-star"} text-yellow-500 mr-1`}
      ></i>,
    );
  }

  return <div className="flex items-center">{stars}</div>;
};
