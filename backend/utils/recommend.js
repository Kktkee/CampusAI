exports.foodRecommend = (foods, user) => {
  let filtered = foods.filter(f => f.price <= user.budget);

  if (user.preference !== "any")
    filtered = filtered.filter(f => f.type === user.preference);

  return filtered.map(f => ({
    ...f,
    reason: `Matches ₹${user.budget} budget and ${user.preference} preference`
  }));
};

exports.eventRecommend = (events) => {
  const random = Math.floor(events.length * 0.2);
  return events.sort(() => 0.5 - Math.random()).slice(0, random + 2);
};