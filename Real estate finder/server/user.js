console.log("user file");

const userName = "vivek";
const userAge = 23;

const getUserData = (a) => {
  console.log("this is a function from user.js " + a);
};

module.exports = {
  userName,
  userAge,
  getUserData,
};
