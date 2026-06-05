from langchain_google_genai import GoogleGenerativeAIEmbeddings
from  dotenv import load_dotenv
load_dotenv()

model = GoogleGenerativeAIEmbeddings(model='gemini-embedding-2', task_type='retrieval_query')

text = "1 line poem" 

result = model.embed_query(text)
print(result)