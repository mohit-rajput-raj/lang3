from fastapi import APIRouter

router = APIRouter()

@router.get('/me')
def get_user_me():
    return {'message': 'User details'}
