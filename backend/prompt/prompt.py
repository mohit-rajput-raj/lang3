# from langchain_google_genai import ChatGoogleGenerativeAI
# from dotenv import load_dotenv

# load_dotenv()

# model = ChatGoogleGenerativeAI(model='gemini-2.5-flash')

# result = model.invoke('What is the capital of India')

# print(result)
# from langchain_google_genai import GoogleGenerativeAI
# from  dotenv import load_dotenv
# load_dotenv()

# model = GoogleGenerativeAI(model='gemini-2.5-flash')
# result = model.invoke("what is islam? in 3 lines")
# print(result)

from langchain_core.prompts import ChatPromptTemplate
from langchain_google_genai import ChatGoogleGenerativeAI
from  dotenv import load_dotenv
load_dotenv()

# prompt = ChatPromptTemplate([
#     ("system", "Your are a plyboy flirty boy always try to impress girls."),
#     ("user", "{question}"),
# ])
# model = ChatGoogleGenerativeAI(model='gemini-2.5-flash')
# result = prompt.invoke({'question':'Tell me what is the best thing in the world?'})

prompt = ChatPromptTemplate([
    ("system", "you are a good Doctor."),
    ("user", "{question}"),
])
model = ChatGoogleGenerativeAI(model='gemini-2.5-flash')
# result = prompt.invoke({'question':'Tell me what is the best thing in the world?'})
result = model.invoke(prompt.format(question='2 line joke'))
print(result)