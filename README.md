# PicVault

An intelligent image management and delivery service for event photographers. 

PicVault leverages **Deep Learning** for automated facial recognition, allowing attendees to instantly find and claim their photos from large event galleries.

## How does PicVault work?

When users register, they take a selfie. PicVault processes that picture, finds a match (faces that were detected in pictures uploaded by photographers) on the database and assigns it. Therefore, users can join events created by photographers and find their photos easily.

## Architecture

PicVault addresses the core bottleneck in event photography: the manual, time-consuming distribution of photos to individual attendees. To do so, it leverages **Deep Learning** for automated facial recognition using [DeepFace](https://github.com/serengil/deepface), an open-source library. 

But there's a problem. Handling heavy image processing within a standard web request cycle is a bad idea. To solve this, the facial recognition pipeline is decoupled from the main API.

## Tech Stack

* **Backend:** Python, Django, DRF
* **Frontend:** React
* **Machine Learning:** DeepFace, PyTorch
* **Infrastructure:** Docker, Docker Compose

## Local Development

The entire environment is containerized. You only need Docker installed.

```bash
git clone [https://github.com/gabichulas/picvault.git](https://github.com/gabichulas/picvault.git)
cd picvault

# Start the services
docker-compose up -d --build

# Run database migrations
docker-compose exec web python manage.py migrate

# Create an admin user to access the dashboard
docker-compose exec web python manage.py createsuperuser
```

## Next Steps

PicVault is in **really** early stages, so changes will be made frequently. Incoming features may include:

- Good-looking UI
- Redis + Celery 
- Face detection improvement (not very good results right now)
- API refactoring as I learn more things about Django

## Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.
