from fastapi import (
    APIRouter,
    Depends,
    HTTPException
)

from sqlalchemy.orm import Session
from sqlalchemy import func

import requests

from app.database import get_db
from app.auth import get_current_user

from app.models.search_history import SearchHistory
from app.models.review import Review

# Notification Service
from app.services.notification_service import send_notification

router = APIRouter(
    prefix="/movies",
    tags=["Movies"]
)


# =========================
# SEARCH MOVIES
# =========================
@router.get("/search")
def search_movies(
    query: str,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    if not query.strip():
        raise HTTPException(
            status_code=400,
            detail={
                "success": False,
                "message": "Invalid request"
            }
        )

    history = SearchHistory(
        user_id=current_user.id,
        keyword=query
    )

    db.add(history)
    db.commit()

    # =========================
    # CREATE NOTIFICATION
    # =========================
    send_notification(
        db=db,
        user_id=current_user.id,
        message=f'You searched for "{query}".',
        notification_type="search"
    )

    return {
        "success": True,
        "message": "Search saved",
        "keyword": query
    }


# =========================
# COMPARE MOVIES
# =========================
@router.get("/compare")
def compare_movies(
    movie1: str,
    movie2: str,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    API_KEY = "8b2506ba"

    movie1_response = requests.get(
        f"https://www.omdbapi.com/?apikey={API_KEY}&i={movie1}"
    ).json()

    movie2_response = requests.get(
        f"https://www.omdbapi.com/?apikey={API_KEY}&i={movie2}"
    ).json()

    if movie1_response.get("Response") == "False":
        raise HTTPException(
            status_code=404,
            detail="Movie 1 not found"
        )

    if movie2_response.get("Response") == "False":
        raise HTTPException(
            status_code=404,
            detail="Movie 2 not found"
        )

    avg_rating1 = (
        db.query(func.avg(Review.rating))
        .filter(Review.movie_id == movie1)
        .scalar()
    )

    avg_rating2 = (
        db.query(func.avg(Review.rating))
        .filter(Review.movie_id == movie2)
        .scalar()
    )

    review_count1 = (
        db.query(Review)
        .filter(Review.movie_id == movie1)
        .count()
    )

    review_count2 = (
        db.query(Review)
        .filter(Review.movie_id == movie2)
        .count()
    )

    return {

        "movie1": {

            "movie_id": movie1,

            "title": movie1_response.get("Title"),

            "poster": movie1_response.get("Poster"),

            "release_year": movie1_response.get("Year"),

            "genre": movie1_response.get("Genre"),

            "runtime": movie1_response.get("Runtime"),

            "director": movie1_response.get("Director"),

            "cast": movie1_response.get("Actors"),

            "plot": movie1_response.get("Plot"),

            "imdb_rating": movie1_response.get("imdbRating"),

            "average_rating": round(avg_rating1 or 0, 1),

            "total_reviews": review_count1

        },

        "movie2": {

            "movie_id": movie2,

            "title": movie2_response.get("Title"),

            "poster": movie2_response.get("Poster"),

            "release_year": movie2_response.get("Year"),

            "genre": movie2_response.get("Genre"),

            "runtime": movie2_response.get("Runtime"),

            "director": movie2_response.get("Director"),

            "cast": movie2_response.get("Actors"),

            "plot": movie2_response.get("Plot"),

            "imdb_rating": movie2_response.get("imdbRating"),

            "average_rating": round(avg_rating2 or 0, 1),

            "total_reviews": review_count2

        }

    }