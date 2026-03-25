const poll = new Map();

const addOption = (option) => {
  if(!option.length) return `Option cannot be empty.`;
  
  const isOptionInPoll = poll.has(option);
  
  if(!isOptionInPoll) {
    poll.set(option, new Set());
    return `Option "${option}" added to the poll.`;
  }
  else  return `Option "${option}" already exists.`;
  
}

// addOption("dave");
// addOption("john");
addOption("chas");
addOption("barry");
addOption("paul");

const vote = (option, voterId) => {
  const isOptionInPoll = poll.has(option);
  if (!isOptionInPoll) return `Option "${option}" does not exist.`;

  const optionVotes = poll.get(option);
  const voter = optionVotes.has(voterId)

  if (voter) return `Voter ${voterId} has already voted for "${option}".`
  else {
    optionVotes.add(voterId);
    return `Voter ${voterId} voted for "${option}".`
  }
}

vote("barry", 1);
vote("barry", 2);
vote("paul", 3);
vote("paul", 4);
vote("paul", 5);
vote("paul", 6);

const displayResults = () => {
  let strArr = ['Poll Results:']

  poll.forEach((value, key) => {
    strArr.push(`${key}: ${value.size} votes`)
  })
  console.log(strArr.join("\n"))
  return strArr.join("\n")
}