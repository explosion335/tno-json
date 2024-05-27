def extract_data(raw_data):
    """Extract needed data from parsed json or form"""
    data = {}

    for key in ["csvSchema", "csvFile"]:
        data[key] = raw_data.get(key, None)

    return data
