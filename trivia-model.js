

export async function getTriviaSet() 
{
  const url = "https://opentdb.com/api.php?amount=10";
  try 
  {
    const response = await fetch(url);
    if (!response.ok) 
    {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    return result;
  } 
  catch (error) 
  {
    console.error(error.message);
  }
}

//console.log(triviaObject.results[1].category);