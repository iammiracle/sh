"""Typed enqueue helper for Celery tasks.

Celery attaches `delay` to decorated functions at runtime, so type checkers
only see the plain function. Cast through a small protocol here instead of
adding an ignore at every call site.
"""
from typing import Any, Protocol, cast


class _Delayable(Protocol):
    def delay(self, *args: Any, **kwargs: Any) -> Any:
        ...


def enqueue(task: Any, *args: Any, **kwargs: Any) -> Any:
    return cast(_Delayable, task).delay(*args, **kwargs)
