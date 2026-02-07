import React from 'react'
import { Outlet } from 'react-router-dom'

export default function () {
  return (
    <div>
        <h2>This IS Dashboard Layout</h2>

        <Outlet />
    </div>
  )
}
