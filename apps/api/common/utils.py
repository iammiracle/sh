"""
Common utils function
"""


def enum_to_option_type(enum_value) -> list:
    """
    Format enums like (1, Europe) to [{"value":1, "label":"Europe"}]
    :param enum_value:
    :return:
    """
    return [
        {'value': str(option[0]), 'label': option[1]} for option in enum_value
    ]
