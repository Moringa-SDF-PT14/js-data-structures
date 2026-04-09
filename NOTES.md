# Data Structures in JS

## Agenda

- Define Data Structrue
- Two Types of DS [Arrays & Objects]
- Arrays & Its Methods
- Objects & Its Methods
- Data Type [String] & Methods

## Data Structure

- Data -> Raw unprocessed information that can be stored, analyzed and used for reasoning
- Structure -> A form in which something occurs

- Data Structure -> A form in which stored information is arranged in computer memory [only stores 0 & 1]

### Approaches to Storing/Arranging Data in System Memory

- Array - pieces of data are arranged in a contiguous [Ordered in a continuous line] memory set.
- *List* - Items are arranged wherever there is space and usually one item has a reference to another.
- Objects/Map/HashMap/HashSet - Data is stored/referenced using key/value pairs.

## Array

- Array -> An ordered collection of items *(of the same type)*.
- They usually arrange data using zero-based index. When attempting to access items, first item is stored at position 0.

### Creating Arrays

This can be done in multiple ways:

1. Array Literal => [a, b, c, d, e, f, g ]
2. Array Constructor => let x = new Array()  => `empty array`, Array(5) => `array with 5 empty slots`,
Array("John", "Lucy", ...) => `array with n slots filled with data`
3. `of` method in the Array class => Array.of(9) `array with n slots filled with data`

    Define Constructor - Special Method/Function that is called when a new item is created from its class.

    Define Class - A group of variables (properties) and functions (methods) that tie together some functionality. OOP [Object Oriented Programming] Paradigms

### Handling Array Elements

1. Access Existing Items - Items are accessed using indices/indexes [zero-based] {First item is at index 0}. Indexing Operator `[index]`.

2. Adding Items or {Changing}  - array[index] = new_value

3. Delete Items

    a. Remove by index (Changes the original array) - array.splice(index, no_items)
    b. Remove first index - array.shift()
    c. Remove last index - array.pop()

### Array Methods

- Actions that can be performed on arrays.

1. Add items to an array

    a. Add items before first index -  array.unshift(a, b, c, d ..)
    b. Add items at the back - array.push(a, b, c, d, ...)

2. Merging 2 arrays (Concatenate / Join)
3. [ishish] length - number of items in the array.
4. Iterative Methods - Go through all items in the array and perform some form of action

    a. forEach - Does not return a new value / array

        array.forEach( fxn )

        fxn => function(value, index){
            no return value needed
        }

    b. map - converts each entity using the specified criteria  and returns the new values in a new array

        array.map( fxn )

        fxn => function(value, index){
            return
        }


    c. filter - identifies items matching the criteria specified and returns the values in a new array

        array.filter ( fxn )

        fxn => function(value, index){
            return boolean value
        }

    d. reduce - convert all items into a single value

        array.reduce( fxn, start_value )

        fxn => function(current_reduced_value, value, index){
            return
        }


## Objects

Object - An entity that has properties and actions that can be performed on them.

Usually store data in key-value format. Each property/action is stored inside its own key (unique)


### Some rules with Keys

1. All keys must be string values. (Must follow the rules of variable naming)
2. If you must violate rule 1, just ensure the key is covered in "".

## String

An array of individual characters => CharSequence

### Properties / Methods

1. length - count number of charactes in text
2. toUpperCase(), toLowerCase()
3. includes(param) - true if param exists as part of text, false otherwise
4. split(param) - chunk string into pieces separated by param
5. charAt(index) - get character at that index
6. trim() - removes white spaces from either side of the text
7. concat(...params) - join two or more strings
8. indexOf(param) - return the index of the first character of param otherwise -1
9. repeat(n) - multiply string n times
10. search(param) - regexp as params
11. substring() - portion of text
