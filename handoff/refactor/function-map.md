# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,039、ページの関数の一番上の関数 1,574、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22400 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30165 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29207 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23773 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22144 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5069 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27070 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25194 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15967 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33598 | 202 | settings | 0520-settings.js |
| openPlot | 13136 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21230 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24412 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31874 | 191 | tools | 0480-tools-1.js |
| openWhole | 8682 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18553 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20224 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19315 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16190 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21022 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30902 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28808 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 10951 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25501 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31632 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16755 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15712 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15467 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13813 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20696 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11113 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1531 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2521 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27300 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1403 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10415 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1538 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2027 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2262 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25674 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7836 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2486 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25802 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29081 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1535 | 45 | 2 | keepLine, releaseKept |
| histSel | 1511 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1540 | 7 | 2 | liveCell, liveCellOff |
| page | 1822 | 7 | 2 | setPage, settingsChanged |
| sugData | 11993 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35667 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1511 | 4 | 2 | closeNews, showNews |
| memory | 1513 | 4 | 2 | memAdd, memOp |
| fromBand | 1541 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5046 | 3 | 2 | commit, commitWork |
| stopping | 5046 | 3 | 2 | commit, commitWork |
| skinTip | 35732 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1511 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1540 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1611 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 725 | 1 | 2 | openSettings, saveSettings |
| livePending | 1539 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5046 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11453 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11993 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34414 | 1 | 2 | clearHistImport, importHistory |
| S | 693 | 79 | 1 | openSettings |
| NF | 764 | 46 | 1 | applyNumFmt |
| commaMode | 764 | 36 | 1 | applyNumFmt |
| engineReady | 3089 | 11 | 1 | startEngine |
| ansNos | 1420 | 8 | 1 | setAnsNos |
| PRO | 986 | 6 | 1 | proChanged |
| keysFolded | 2071 | 6 | 1 | foldKeys |
| dualKeys | 2027 | 5 | 1 | applyDualKeys |
| histTouching | 1554 | 4 | 1 | histTouchEnd |
| rpnKeys | 1980 | 4 | 1 | buildKeypad |
| digitsSeen | 26515 | 4 | 1 | digitsMark |
| histReveal | 1544 | 3 | 1 | revealHistLine |
| pinch | 1671 | 3 | 1 | bindPinch |
| engineName | 33927 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1539 | 2 | 1 | showPreview |
| progEl | 2199 | 2 | 1 | progBand |
| previewTimer | 3089 | 2 | 1 | exprChanged |
| busyTimer | 5046 | 2 | 1 | commitWork |
| flashTimer | 5340 | 2 | 1 | flashRecorded |
| heldTimer | 340 | 1 | 1 | heldNote |
| fitScales | 644 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 310 | 1 | — | 0020-helpers.js |
| trf | 313 | 1 | — | 0020-helpers.js |
| debounce | 318 | 1 | — | 0020-helpers.js |
| vibrate | 319 | 1 | — | 0020-helpers.js |
| own | 323 | 1 | — | 0020-helpers.js |
| toast | 328 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 341 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 346 | 4 | — | 0020-helpers.js |
| copyText | 352 | 4 | — | 0020-helpers.js |
| openUrl | 356 | 4 | — | 0020-helpers.js |
| manualLang | 370 | 1 | — | 0020-helpers.js |
| manualUrl | 371 | 1 | — | 0020-helpers.js |
| manualPdf | 372 | 1 | — | 0020-helpers.js |
| loadManual | 373 | 11 | — | 0020-helpers.js |
| openManualWeb | 385 | 4 | — | 0020-helpers.js |
| openManual | 390 | 13 | — | 0020-helpers.js |
| renderManual | 403 | 32 | — | 0020-helpers.js |
| manualGo | 435 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 504 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 622 | 1 | — | 0040-settings.js |
| clampText | 623 | 1 | — | 0040-settings.js |
| textFactor | 624 | 1 | — | 0040-settings.js |
| textScale | 625 | 1 | — | 0040-settings.js |
| histScale | 626 | 1 | — | 0040-settings.js |
| wrapMode | 634 | 1 | — | 0040-settings.js |
| wrapChars | 635 | 1 | — | 0040-settings.js |
| applyWrap | 636 | 5 | — | 0040-settings.js |
| applyTextSize | 645 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 661 | 5 | refitT | 0040-settings.js |
| setTextFactor | 668 | 8 | — | 0040-settings.js |
| saveSettings | 726 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 746 | 4 | — | 0050-number-format.js |
| localeFormat | 753 | 11 | — | 0050-number-format.js |
| groupLike | 771 | 14 | — | 0050-number-format.js |
| applyNumFmt | 786 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 808 | 13 | — | 0050-number-format.js |
| isDigit | 821 | 1 | — | 0050-number-format.js |
| ungroupDots | 827 | 4 | — | 0050-number-format.js |
| toInternal | 831 | 10 | — | 0050-number-format.js |
| toDisplay | 842 | 8 | — | 0050-number-format.js |
| mathSource | 865 | 13 | — | 0050-number-format.js |
| commaMath | 879 | 17 | — | 0050-number-format.js |
| decSign | 897 | 1 | — | 0050-number-format.js |
| digitSpaces | 909 | 21 | — | 0050-number-format.js |
| groupedRun | 933 | 11 | — | 0050-number-format.js |
| formatProblem | 945 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 987 | 8 | — | 0060-pro.js |
| proOffered | 995 | 1 | — | 0060-pro.js |
| hasPro | 996 | 1 | — | 0060-pro.js |
| proGate | 1067 | 6 | — | 0060-pro.js |
| maxPrecision | 1073 | 1 | — | 0060-pro.js |
| try3dLeft | 1083 | 4 | — | 0060-pro.js |
| can3d | 1087 | 1 | — | 0060-pro.js |
| may3d | 1089 | 1 | — | 0060-pro.js |
| open3dOk | 1091 | 6 | — | 0060-pro.js |
| startTry3d | 1097 | 6 | — | 0060-pro.js |
| endTry3d | 1104 | 7 | — | 0060-pro.js |
| showTry3d | 1111 | 1 | — | 0060-pro.js |
| trycadLeft | 1116 | 1 | — | 0060-pro.js |
| trycadMark | 1120 | 1 | — | 0060-pro.js |
| trycadWasOn | 1121 | 1 | — | 0060-pro.js |
| cadOk | 1122 | 12 | — | 0060-pro.js |
| endTrycad | 1134 | 6 | — | 0060-pro.js |
| left3d | 1142 | 6 | — | 0060-pro.js |
| reviewApi | 1172 | 4 | — | 0060-pro.js |
| reviewRec | 1176 | 1 | — | 0060-pro.js |
| installTime | 1184 | 6 | — | 0060-pro.js |
| reviewWhy | 1191 | 22 | — | 0060-pro.js |
| reviewMoment | 1214 | 6 | — | 0060-pro.js |
| askReview | 1220 | 6 | — | 0060-pro.js |
| reviewNote | 1226 | 1 | — | 0060-pro.js |
| noteUse | 1232 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1237 | 9 | — | 0060-pro.js |
| reviewDone | 1247 | 7 | — | 0060-pro.js |
| decimalsOnly | 1261 | 1 | — | 0060-pro.js |
| optsFor | 1262 | 4 | — | 0060-pro.js |
| addNotes | 1269 | 4 | — | 0060-pro.js |
| exactBeside | 1276 | 4 | — | 0060-pro.js |
| plainerForms | 1280 | 16 | — | 0060-pro.js |
| engineOpts | 1296 | 7 | — | 0060-pro.js |
| timeLimit | 1310 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1328 | 14 | — | 0070-history.js |
| histLineCheck | 1368 | 16 | — | 0070-history.js |
| validAnsNo | 1384 | 1 | — | 0070-history.js |
| histNoOf | 1402 | 1 | — | 0070-history.js |
| numberLines | 1405 | 6 | histNo | 0070-history.js |
| ansSkip | 1419 | 1 | — | 0070-history.js |
| setAnsNos | 1428 | 4 | ansNos | 0070-history.js |
| ansOf | 1434 | 13 | — | 0070-history.js |
| ansFollowHistory | 1449 | 12 | — | 0070-history.js |
| ansNowIndex | 1462 | 6 | — | 0070-history.js |
| toAsk | 1483 | 1 | — | 0070-history.js |
| askUses | 1484 | 16 | — | 0070-history.js |
| saveHistoryNow | 1501 | 1 | — | 0070-history.js |
| trimHistory | 1504 | 6 | — | 0070-history.js |
| clip | 1516 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1565 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1571 | 1 | — | 0080-elements-1.js |
| histUser | 1572 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1573 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1599 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1614 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1625 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1647 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1653 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1672 | 1 | — | 0080-elements-1.js |
| pinchApply | 1675 | 9 | — | 0080-elements-1.js |
| freezeLong | 1688 | 9 | — | 0080-elements-1.js |
| thawLong | 1697 | 1 | — | 0080-elements-1.js |
| bindPinch | 1698 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1808 | 1 | — | 0080-elements-1.js |
| makeKey | 1847 | 44 | — | 0080-elements-1.js |
| bindPress | 1894 | 26 | — | 0080-elements-1.js |
| openVarPop | 1923 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1937 | 1 | — | 0080-elements-1.js |
| symPage | 1941 | 22 | — | 0080-elements-1.js |
| symFields | 1964 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1981 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2029 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2052 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2053 | 12 | — | 0080-elements-1.js |
| foldKeys | 2072 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2088 | 35 | — | 0080-elements-1.js |
| setPage | 2123 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2136 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2149 | 9 | — | 0080-elements-1.js |
| progOn | 2169 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2170 | 4 | — | 0080-elements-1.js |
| progType | 2175 | 7 | — | 0080-elements-1.js |
| progInt | 2183 | 5 | — | 0080-elements-1.js |
| progParts | 2188 | 11 | — | 0080-elements-1.js |
| progBand | 2200 | 10 | progEl | 0080-elements-1.js |
| progSave | 2210 | 1 | — | 0080-elements-1.js |
| rpnClean | 2226 | 9 | — | 0080-elements-1.js |
| rpnItem | 2236 | 8 | — | 0080-elements-1.js |
| rpnLine | 2245 | 1 | — | 0080-elements-1.js |
| rpnFill | 2247 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2254 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2261 | 1 | — | 0080-elements-1.js |
| rpnSave | 2263 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2264 | 1 | — | 0080-elements-1.js |
| rpnKey | 2268 | 7 | — | 0080-elements-1.js |
| rpnArg | 2278 | 14 | — | 0080-elements-1.js |
| rpnWork | 2295 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2305 | 1 | — | 0080-elements-1.js |
| rpnTake | 2306 | 15 | — | 0080-elements-1.js |
| rpnOp | 2321 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2346 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2357 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2368 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2374 | 7 | — | 0080-elements-1.js |
| rpnShown | 2385 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2398 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2429 | 6 | — | 0080-elements-1.js |
| progRefresh | 2436 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2441 | 37 | — | 0080-elements-1.js |
| offerUndo | 2487 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2492 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2510 | 8 | — | 0080-elements-1.js |
| tgt | 2522 | 1 | — | 0080-elements-1.js |
| targetChanged | 2523 | 1 | — | 0080-elements-1.js |
| boxSelected | 2525 | 1 | — | 0080-elements-1.js |
| insert | 2526 | 32 | — | 0080-elements-1.js |
| naturalKey | 2563 | 17 | — | 0080-elements-1.js |
| naturalMove | 2582 | 11 | — | 0080-elements-1.js |
| mlOn | 2600 | 1 | — | 0080-elements-1.js |
| mlLoad | 2601 | 10 | — | 0080-elements-1.js |
| mlSetup | 2612 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2641 | 1 | — | 0080-elements-1.js |
| mlFromField | 2644 | 12 | — | 0080-elements-1.js |
| mlChanged | 2657 | 12 | — | 0080-elements-1.js |
| mlTidy | 2672 | 5 | — | 0080-elements-1.js |
| mlWords | 2678 | 5 | — | 0080-elements-1.js |
| mlTeX | 2688 | 15 | — | 0080-elements-1.js |
| mlInsert | 2704 | 11 | — | 0080-elements-1.js |
| mlAction | 2716 | 9 | — | 0080-elements-1.js |
| action | 2725 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2815 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2933 | 14 | — | 0080-elements-1.js |
| autosize | 2947 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2969 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2976 | 15 | — | 0080-elements-1.js |
| revealX | 2991 | 15 | — | 0080-elements-1.js |
| focusExpr | 3006 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3024 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3056 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3072 | 7 | — | 0090-elements-2.js |
| normalizeField | 3079 | 7 | — | 0090-elements-2.js |
| noteField | 3096 | 9 | — | 0090-elements-2.js |
| stepField | 3105 | 13 | — | 0090-elements-2.js |
| syncTyping | 3120 | 1 | — | 0090-elements-2.js |
| exprChanged | 3121 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3142 | 1 | — | 0090-elements-2.js |
| updateMathView | 3146 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3176 | 8 | — | 0090-elements-2.js |
| mathMarks | 3187 | 9 | — | 0090-elements-2.js |
| naturalSource | 3199 | 8 | — | 0090-elements-2.js |
| revealAt | 3207 | 10 | — | 0090-elements-2.js |
| revealIn | 3218 | 5 | — | 0090-elements-2.js |
| inputNotes | 3255 | 80 | — | 0090-elements-2.js |
| withNotes | 3336 | 10 | — | 0090-elements-2.js |
| previewFor | 3348 | 25 | — | 0090-elements-2.js |
| runPreview | 3373 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3410 | 16 | — | 0090-elements-2.js |
| shownText | 3427 | 6 | — | 0090-elements-2.js |
| displayResult | 3433 | 6 | — | 0090-elements-2.js |
| copyResultText | 3441 | 5 | — | 0090-elements-2.js |
| latexOf | 3449 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3483 | 20 | — | 0090-elements-2.js |
| ungroupText | 3505 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3511 | 4 | — | 0090-elements-2.js |
| resultText | 3515 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3526 | 40 | — | 0090-elements-2.js |
| supText | 3579 | 1 | — | 0090-elements-2.js |
| topApprox | 3581 | 13 | — | 0090-elements-2.js |
| resultLines | 3595 | 7 | — | 0090-elements-2.js |
| hasUnits | 3603 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3608 | 7 | — | 0090-elements-2.js |
| numberNodes | 3618 | 41 | — | 0090-elements-2.js |
| plainInto | 3660 | 13 | — | 0090-elements-2.js |
| groupText | 3679 | 14 | — | 0090-elements-2.js |
| mathWords | 3697 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3761 | 8 | — | 0090-elements-2.js |
| mjLoad | 3775 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3795 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3832 | 7 | — | 0090-elements-2.js |
| showResult | 3839 | 20 | — | 0090-elements-2.js |
| fitLines | 3861 | 27 | — | 0090-elements-2.js |
| mathResult | 3894 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4034 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4035 | 6 | — | 0090-elements-2.js |
| endsOpen | 4042 | 1 | — | 0090-elements-2.js |
| localMessage | 4043 | 13 | — | 0090-elements-2.js |
| sayable | 4064 | 1 | — | 0090-elements-2.js |
| POLE | 4065 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4066 | 1 | — | 0090-elements-2.js |
| typedCall | 4068 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4079 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4092 | 1 | — | 0100-giac-1.js |
| casKind | 4093 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4112 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4124 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4134 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4144 | 10 | — | 0100-giac-1.js |
| casHint | 4155 | 13 | — | 0100-giac-1.js |
| casLoad | 4171 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4175 | 9 | — | 0100-giac-1.js |
| casFailText | 4186 | 1 | — | 0100-giac-1.js |
| casPlain | 4193 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4194 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4199 | 6 | — | 0100-giac-1.js |
| casSame | 4207 | 5 | — | 0100-giac-1.js |
| casNum | 4228 | 6 | — | 0100-giac-1.js |
| casClose | 4236 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4241 | 1 | — | 0100-giac-1.js |
| listOf | 4242 | 1 | — | 0100-giac-1.js |
| casCheck | 4243 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4351 | 5 | — | 0100-giac-1.js |
| casDefinite | 4361 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4413 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4445 | 23 | — | 0100-giac-1.js |
| topSplit | 4469 | 9 | — | 0100-giac-1.js |
| casAngled | 4484 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4490 | 12 | — | 0100-giac-1.js |
| casTry | 4502 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4637 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4656 | 65 | — | 0100-giac-1.js |
| topArgs | 4722 | 10 | — | 0100-giac-1.js |
| engineForm | 4736 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4737 | 77 | — | 0100-giac-1.js |
| exactAgain | 4825 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4836 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4873 | 15 | — | 0100-giac-1.js |
| quantityName | 4888 | 1 | — | 0100-giac-1.js |
| dimText | 4890 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4902 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4907 | 25 | — | 0100-giac-1.js |
| showPreview | 4940 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4952 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4953 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4954 | 36 | — | 0100-giac-1.js |
| inchHint | 4993 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5004 | 1 | — | 0100-giac-1.js |
| symbolNote | 5007 | 20 | — | 0100-giac-1.js |
| inchNote | 5027 | 11 | — | 0100-giac-1.js |
| cutMessage | 5039 | 6 | — | 0100-giac-1.js |
| commit | 5057 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5069 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5334 | 1 | — | 0100-giac-1.js |
| keptStale | 5335 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5337 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5341 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5348 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5392 | 19 | — | 0100-giac-1.js |
| releaseKept | 5413 | 31 | kept | 0100-giac-1.js |
| keptCut | 5449 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5497 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5520 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5530 | 16 | — | 0100-giac-1.js |
| definitionMade | 5546 | 27 | — | 0100-giac-1.js |
| setInput | 5573 | 8 | — | 0100-giac-1.js |
| hasAns | 5587 | 1 | — | 0110-giac-2.js |
| ansResolved | 5588 | 13 | — | 0110-giac-2.js |
| ansAgain | 5606 | 22 | ansLater | 0110-giac-2.js |
| announce | 5651 | 7 | — | 0110-giac-2.js |
| formBoxes | 5684 | 1 | — | 0110-giac-2.js |
| cfRow | 5686 | 1 | — | 0110-giac-2.js |
| cfCol | 5687 | 1 | — | 0110-giac-2.js |
| cfOp | 5688 | 1 | — | 0110-giac-2.js |
| cfBig | 5689 | 1 | — | 0110-giac-2.js |
| cfT | 5690 | 1 | — | 0110-giac-2.js |
| cfLbl | 5691 | 1 | — | 0110-giac-2.js |
| textWidth | 5791 | 1 | — | 0110-giac-2.js |
| cfTeX | 5793 | 1 | — | 0110-giac-2.js |
| renderTeX | 5794 | 4 | — | 0110-giac-2.js |
| scanBox | 5802 | 11 | — | 0110-giac-2.js |
| boxText | 5814 | 5 | — | 0110-giac-2.js |
| isName | 5819 | 1 | — | 0110-giac-2.js |
| asUnknown | 5822 | 5 | — | 0110-giac-2.js |
| formUnknown | 5830 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5832 | 9 | — | 0110-giac-2.js |
| formVar | 5842 | 5 | — | 0110-giac-2.js |
| formValue | 5847 | 10 | — | 0110-giac-2.js |
| eqNames | 5858 | 4 | — | 0110-giac-2.js |
| countEq | 5862 | 1 | — | 0110-giac-2.js |
| formProblems | 5864 | 36 | — | 0110-giac-2.js |
| formMissing | 5901 | 9 | — | 0110-giac-2.js |
| openForm | 5911 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 6032 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6094 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6118 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6168 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6172 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6207 | 7 | — | 0110-giac-2.js |
| showCellPos | 6214 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6219 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6247 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6257 | 1 | — | 0110-giac-2.js |
| buildEquations | 6258 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6292 | 2 | — | 0110-giac-2.js |
| removeEquation | 6294 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6305 | 6 | — | 0110-giac-2.js |
| eqSide | 6312 | 5 | — | 0110-giac-2.js |
| solveExpr | 6317 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6331 | 4 | — | 0110-giac-2.js |
| closeForm | 6335 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6347 | 4 | — | 0110-giac-2.js |
| focusBox | 6354 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6363 | 11 | — | 0110-giac-2.js |
| formEnter | 6377 | 17 | — | 0110-giac-2.js |
| formChanged | 6394 | 63 | — | 0110-giac-2.js |
| revealResult | 6461 | 14 | — | 0110-giac-2.js |
| formInsert | 6476 | 17 | — | 0110-giac-2.js |
| formCalculate | 6493 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6526 | 8 | — | 0110-giac-2.js |
| formRestore | 6534 | 8 | — | 0110-giac-2.js |
| formRemember | 6543 | 19 | — | 0110-giac-2.js |
| keepDraft | 6565 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6570 | 5 | — | 0110-giac-2.js |
| formStep | 6576 | 14 | — | 0110-giac-2.js |
| formClear | 6590 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6601 | 23 | — | 0110-giac-2.js |
| matrixCells | 6625 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6635 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6648 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6665 | 11 | — | 0110-giac-2.js |
| pasteValue | 6678 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6686 | 10 | — | 0110-giac-2.js |
| pastedValues | 6697 | 12 | — | 0110-giac-2.js |
| pasteText | 6711 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6717 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6784 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6793 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6822 | 27 | — | 0110-giac-2.js |
| parseBlock | 6849 | 17 | — | 0110-giac-2.js |
| formPaste | 6866 | 42 | — | 0110-giac-2.js |
| splitTop | 6910 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6921 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6964 | 8 | — | 0110-giac-2.js |
| hasX | 6978 | 1 | — | 0110-giac-2.js |
| hasVar | 6979 | 1 | — | 0110-giac-2.js |
| r6 | 6980 | 1 | — | 0110-giac-2.js |
| eqVars | 6981 | 4 | — | 0110-giac-2.js |
| formGraphable | 6985 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7005 | 11 | — | 0110-giac-2.js |
| around | 7016 | 1 | — | 0110-giac-2.js |
| pairText | 7017 | 1 | — | 0110-giac-2.js |
| formGraph | 7018 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7102 | 11 | — | 0120-giac-3.js |
| plotSystem | 7114 | 15 | — | 0120-giac-3.js |
| matrixRows | 7140 | 15 | — | 0120-giac-3.js |
| graphRoute | 7155 | 32 | — | 0120-giac-3.js |
| graphOf | 7187 | 23 | — | 0120-giac-3.js |
| graphLabel | 7211 | 2 | — | 0120-giac-3.js |
| plottable | 7218 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7227 | 1 | — | 0120-giac-3.js |
| beforeClose | 7229 | 4 | — | 0120-giac-3.js |
| selectBox | 7235 | 17 | — | 0120-giac-3.js |
| firstPart | 7254 | 5 | — | 0120-giac-3.js |
| referenceParts | 7272 | 1 | — | 0120-giac-3.js |
| referenceText | 7273 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7274 | 1 | — | 0120-giac-3.js |
| lineRefs | 7276 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7277 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7299 | 16 | — | 0120-giac-3.js |
| rowValue | 7320 | 7 | — | 0120-giac-3.js |
| insertText | 7330 | 7 | — | 0120-giac-3.js |
| wrapValue | 7337 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7351 | 7 | — | 0120-giac-3.js |
| roundHowText | 7359 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7365 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7390 | 4 | — | 0120-giac-3.js |
| halfUlp | 7395 | 5 | — | 0120-giac-3.js |
| keptValue | 7407 | 7 | — | 0120-giac-3.js |
| applyUnc | 7416 | 10 | — | 0120-giac-3.js |
| settlePM | 7430 | 1 | — | 0120-giac-3.js |
| settleUnc | 7435 | 21 | — | 0120-giac-3.js |
| pmRight | 7474 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7475 | 1 | — | 0120-giac-3.js |
| lossKind | 7476 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7491 | 1 | — | 0120-giac-3.js |
| lossFound | 7494 | 17 | — | 0120-giac-3.js |
| settleLoss | 7513 | 31 | — | 0120-giac-3.js |
| lossPreview | 7546 | 6 | — | 0120-giac-3.js |
| decParts | 7554 | 6 | — | 0120-giac-3.js |
| sigDigits | 7561 | 1 | — | 0120-giac-3.js |
| roundSig | 7563 | 12 | — | 0120-giac-3.js |
| decAgree | 7576 | 7 | — | 0120-giac-3.js |
| curPrecision | 7584 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7588 | 1 | — | 0120-giac-3.js |
| ansBack | 7604 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7623 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7626 | 1 | — | 0120-giac-3.js |
| bigTried | 7627 | 1 | — | 0120-giac-3.js |
| hpGet | 7628 | 1 | — | 0120-giac-3.js |
| selUnc | 7632 | 5 | — | 0120-giac-3.js |
| lineUsable | 7638 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7640 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7644 | 5 | — | 0120-giac-3.js |
| refApprox | 7650 | 10 | — | 0120-giac-3.js |
| refineRefs | 7664 | 30 | — | 0120-giac-3.js |
| lineAgain | 7699 | 1 | — | 0120-giac-3.js |
| bigExact | 7700 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7742 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7754 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7760 | 4 | — | 0120-giac-3.js |
| insertResult | 7765 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7803 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7812 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7814 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7820 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7821 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7829 | 1 | — | 0120-giac-3.js |
| renderHistory | 7837 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7876 | 4 | — | 0120-giac-3.js |
| drawOlder | 7880 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7895 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7899 | 12 | — | 0120-giac-3.js |
| historyItem | 7912 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7975 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8001 | 16 | — | 0120-giac-3.js |
| oneItems | 8022 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8023 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8024 | 11 | — | 0120-giac-3.js |
| oneLines | 8035 | 14 | — | 0120-giac-3.js |
| edgeFade | 8051 | 6 | — | 0120-giac-3.js |
| fadeSel | 8061 | 1 | — | 0120-giac-3.js |
| fadesIn | 8062 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8075 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8084 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8110 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8161 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8162 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8170 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8204 | 89 | — | 0120-giac-3.js |
| functionOfX | 8296 | 8 | — | 0120-giac-3.js |
| outerParens | 8305 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8324 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8383 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8393 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8403 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8416 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8420 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8432 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8443 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8446 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8466 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8472 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8473 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8480 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8507 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8527 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8640 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8682 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8871 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8936 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8968 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8988 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10100 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10112 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10135 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10138 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10142 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10159 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10160 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10172 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10183 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10245 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10284 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10399 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10441 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10448 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10449 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10462 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10463 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10464 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10470 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10496 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10504 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10570 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10612 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10621 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10630 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10639 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10649 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10663 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10679 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10684 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10696 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10697 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10698 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10700 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10703 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10710 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10722 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10723 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10725 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10734 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10737 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10748 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10749 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10766 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10781 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10782 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10784 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10831 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10849 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10857 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10878 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10879 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10890 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10903 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10937 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10951 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11105 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11114 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11132 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11141 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11162 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11168 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11189 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11195 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11205 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11220 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11252 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11257 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11296 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11315 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11359 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11426 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11434 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11454 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11459 | 14 | — | 0160-examples.js |
| runStarter | 11473 | 6 | nextOpts | 0160-examples.js |
| useExample | 11623 | 5 | — | 0160-examples.js |
| openExamples | 11628 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11662 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11697 | 7 | — | 0170-catalogs.js |
| catName | 11741 | 1 | — | 0170-catalogs.js |
| openCatalog | 11860 | 73 | — | 0170-catalogs.js |
| catalogRow | 11933 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11966 | 11 | — | 0170-catalogs.js |
| useItem | 11977 | 5 | — | 0170-catalogs.js |
| unitText | 12019 | 5 | — | 0170-catalogs.js |
| loadSugData | 12024 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12031 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12059 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12075 | 15 | — | 0170-catalogs.js |
| unitsIn | 12092 | 14 | — | 0170-catalogs.js |
| unitNote | 12106 | 1 | — | 0170-catalogs.js |
| conversionChips | 12108 | 13 | — | 0170-catalogs.js |
| nameChips | 12123 | 40 | — | 0170-catalogs.js |
| unitCategory | 12164 | 4 | — | 0170-catalogs.js |
| showSuggest | 12168 | 11 | — | 0170-catalogs.js |
| applySuggest | 12180 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12201 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12243 | 62 | — | 0170-catalogs.js |
| argContext | 12310 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12328 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12364 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12392 | 1 | — | 0180-plot.js |
| topParts | 12394 | 12 | — | 0180-plot.js |
| topEquals | 12407 | 9 | — | 0180-plot.js |
| lineItems | 12419 | 28 | — | 0180-plot.js |
| equal2dKey | 12451 | 1 | — | 0180-plot.js |
| equal2dFor | 12452 | 9 | — | 0180-plot.js |
| plotItems | 12461 | 7 | — | 0180-plot.js |
| itemDefines | 12471 | 1 | — | 0180-plot.js |
| boxKind | 12485 | 1 | — | 0180-plot.js |
| tRange | 12487 | 1 | — | 0180-plot.js |
| sampleCurve | 12489 | 27 | — | 0180-plot.js |
| marchCells | 12518 | 48 | — | 0180-plot.js |
| gridAxis | 12566 | 1 | — | 0180-plot.js |
| computeImplicit | 12568 | 50 | — | 0180-plot.js |
| implicitWindow | 12619 | 8 | — | 0180-plot.js |
| shownExpr | 12630 | 1 | — | 0180-plot.js |
| setItems | 12631 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12671 | 1 | — | 0190-sliders.js |
| sliderLetters | 12673 | 13 | — | 0190-sliders.js |
| withSliders | 12687 | 4 | — | 0190-sliders.js |
| sliderOf | 12694 | 9 | — | 0190-sliders.js |
| sliderSet | 12703 | 5 | — | 0190-sliders.js |
| sliderNum | 12709 | 5 | — | 0190-sliders.js |
| sliderValues | 12714 | 5 | — | 0190-sliders.js |
| sliderShown | 12719 | 1 | — | 0190-sliders.js |
| sliderBox | 12722 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12848 | 22 | — | 0190-sliders.js |
| sliderGif | 12872 | 39 | — | 0190-sliders.js |
| frameWithBand | 12912 | 12 | — | 0190-sliders.js |
| closedCurve | 12926 | 6 | — | 0190-sliders.js |
| selfCrossings | 12938 | 35 | — | 0190-sliders.js |
| crossesItself | 12973 | 38 | — | 0190-sliders.js |
| overlapShare | 13014 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13050 | 1 | — | 0190-sliders.js |
| curveValue | 13051 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13065 | 23 | — | 0190-sliders.js |
| computeCurves | 13088 | 9 | — | 0190-sliders.js |
| curvesBox | 13098 | 8 | — | 0190-sliders.js |
| drawCurves | 13106 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13126 | 10 | — | 0190-sliders.js |
| openPlot | 13136 | 197 | — | 0190-sliders.js |
| openPlotWith | 13341 | 30 | — | 0190-sliders.js |
| askEngine | 13377 | 4 | — | 0190-sliders.js |
| numValue | 13385 | 4 | — | 0190-sliders.js |
| exactText | 13390 | 4 | — | 0190-sliders.js |
| applyPending | 13395 | 45 | — | 0190-sliders.js |
| compute | 13440 | 92 | — | 0190-sliders.js |
| autoView | 13532 | 50 | — | 0190-sliders.js |
| ctlRoom | 13583 | 4 | — | 0190-sliders.js |
| withoutRoom | 13588 | 5 | — | 0190-sliders.js |
| gifRoom | 13594 | 5 | — | 0190-sliders.js |
| niceStep | 13599 | 6 | — | 0190-sliders.js |
| engineNum | 13606 | 3 | — | 0190-sliders.js |
| fmt | 13610 | 7 | — | 0190-sliders.js |
| gridValues | 13619 | 8 | — | 0190-sliders.js |
| viewOk | 13628 | 4 | — | 0190-sliders.js |
| draw | 13632 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13743 | 27 | — | 0190-sliders.js |
| shortValue | 13772 | 10 | — | 0190-sliders.js |
| zoom | 13782 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13813 | 134 | — | 0190-sliders.js |
| showPoint | 13947 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13973 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14022 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14023 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14028 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14044 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14048 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14049 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14064 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14091 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14101 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14122 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14174 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14178 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14179 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14181 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14190 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14201 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14212 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14223 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14247 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14260 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14281 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14288 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14295 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14314 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14332 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14334 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14347 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14374 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14376 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14381 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14394 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14402 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14404 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14423 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14446 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14452 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14459 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14478 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14504 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14516 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14529 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14536 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14537 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14539 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14540 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14546 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14563 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14590 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14658 | 56 | — | 0230-area.js |
| syncAreaBox | 14715 | 8 | — | 0230-area.js |
| setAreaOpen | 14725 | 11 | — | 0230-area.js |
| revToggled | 14738 | 11 | — | 0230-area.js |
| revFailed | 14757 | 6 | — | 0230-area.js |
| revLit | 14763 | 1 | — | 0230-area.js |
| revTo3d | 14764 | 25 | — | 0230-area.js |
| revHint | 14791 | 5 | — | 0230-area.js |
| revReady | 14798 | 7 | — | 0230-area.js |
| buildShapes | 14809 | 27 | — | 0230-area.js |
| buildShapes2d | 14836 | 1 | — | 0230-area.js |
| drawShape2d | 14839 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14850 | 19 | — | 0230-area.js |
| areaG | 14869 | 1 | — | 0230-area.js |
| areaTyped | 14873 | 1 | — | 0230-area.js |
| areaPairChanged | 14874 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14941 | 16 | — | 0230-area.js |
| findCrossings | 14959 | 32 | — | 0230-area.js |
| niceNumber | 14993 | 14 | — | 0230-area.js |
| short | 15007 | 1 | — | 0230-area.js |
| numberPart | 15009 | 4 | — | 0230-area.js |
| splitRoots | 15014 | 8 | — | 0230-area.js |
| computeArea | 15025 | 10 | — | 0230-area.js |
| areaKey | 15036 | 4 | — | 0230-area.js |
| showAreaMode | 15040 | 7 | — | 0230-area.js |
| setAreaMode | 15047 | 11 | — | 0230-area.js |
| revealArea | 15059 | 9 | — | 0230-area.js |
| computeAreaOnly | 15069 | 72 | — | 0230-area.js |
| numberPartVec | 15141 | 1 | — | 0230-area.js |
| seriesY | 15144 | 11 | — | 0230-area.js |
| drawArea | 15155 | 88 | — | 0230-area.js |
| fmtK | 15244 | 5 | — | 0230-area.js |
| revState | 15250 | 4 | — | 0230-area.js |
| revUndoable | 15254 | 12 | — | 0230-area.js |
| revRestore | 15266 | 7 | — | 0230-area.js |
| revOpen | 15274 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15293 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15294 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15296 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15301 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15311 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15314 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15327 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15361 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15368 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15376 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15396 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15406 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15410 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15465 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15467 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15605 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15632 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15712 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15856 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15888 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15901 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15917 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15918 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15920 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15932 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15945 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15952 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15956 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15967 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16173 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16190 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16356 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16374 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16377 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16401 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16421 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16428 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16453 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16466 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16532 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16646 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16681 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16694 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16724 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16746 | 1 | — | 0260-volume.js |
| shapeTo3d | 16748 | 7 | — | 0260-volume.js |
| buildVolume3d | 16755 | 143 | — | 0260-volume.js |
| volumeAuto | 16900 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16912 | 6 | — | 0260-volume.js |
| drawSphere | 16920 | 25 | — | 0260-volume.js |
| clearVolume | 16946 | 8 | — | 0260-volume.js |
| setVolumeShade | 16956 | 15 | — | 0260-volume.js |
| solidNow | 16979 | 7 | — | 0260-volume.js |
| showSolidValues | 16986 | 17 | — | 0260-volume.js |
| solidRefresh | 17004 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17009 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17016 | 30 | — | 0260-volume.js |
| volumeSetup | 17047 | 10 | — | 0260-volume.js |
| realRegion | 17067 | 9 | — | 0260-volume.js |
| findRealRegion | 17076 | 58 | — | 0260-volume.js |
| signChanges | 17135 | 9 | — | 0260-volume.js |
| polar | 17144 | 1 | — | 0260-volume.js |
| regionExpr | 17147 | 6 | — | 0260-volume.js |
| regionNumeric | 17155 | 10 | — | 0260-volume.js |
| regionDigits | 17166 | 1 | — | 0260-volume.js |
| regionExact | 17172 | 1 | — | 0260-volume.js |
| regionIntegral | 17175 | 9 | — | 0260-volume.js |
| aboutValue | 17185 | 1 | — | 0260-volume.js |
| computeVolume | 17188 | 32 | — | 0260-volume.js |
| encOffer | 17223 | 9 | — | 0260-volume.js |
| computeSurface | 17234 | 64 | — | 0260-volume.js |
| encD | 17321 | 1 | — | 0260-volume.js |
| encGrid | 17323 | 5 | — | 0260-volume.js |
| encParts | 17329 | 22 | — | 0260-volume.js |
| encEdge | 17353 | 14 | — | 0260-volume.js |
| nearSimples | 17368 | 12 | — | 0260-volume.js |
| nearSimple | 17380 | 1 | — | 0260-volume.js |
| shiftSq | 17382 | 1 | — | 0260-volume.js |
| encValues | 17384 | 1 | — | 0260-volume.js |
| encRound | 17386 | 39 | — | 0260-volume.js |
| encRect | 17427 | 33 | — | 0260-volume.js |
| encSum | 17462 | 28 | — | 0260-volume.js |
| encNumeric | 17492 | 6 | — | 0260-volume.js |
| encText | 17499 | 12 | — | 0260-volume.js |
| encExpr | 17513 | 13 | — | 0260-volume.js |
| encIntegral | 17528 | 20 | — | 0260-volume.js |
| encRegion | 17551 | 34 | — | 0260-volume.js |
| computeEnclosed | 17586 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17676 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17677 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17691 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17708 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17710 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17809 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17881 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17898 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17898 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17900 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17907 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17922 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17930 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17936 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17970 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17980 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17992 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18076 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18082 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18100 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18173 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18175 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18184 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18209 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18240 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18306 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18326 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18339 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18350 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18351 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18357 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18407 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18408 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18414 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18438 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18447 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18478 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18485 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18488 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18495 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18513 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18517 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18540 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18547 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18552 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18553 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18733 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18746 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18796 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18804 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18820 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18854 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18872 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18873 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18880 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18886 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18898 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18903 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18918 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18937 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18958 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19008 | 10 | — | 0290-3d-plot-1.js |
| labText | 19019 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19022 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19023 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19034 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19049 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19054 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19073 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19088 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19117 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19119 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19121 | 1 | — | 0290-3d-plot-1.js |
| digits | 19123 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19133 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19137 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19144 | 29 | — | 0290-3d-plot-1.js |
| digText | 19174 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19183 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19185 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19187 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19191 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19203 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19283 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19292 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19308 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19315 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19484 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19511 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19540 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19561 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19573 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19586 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19599 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19659 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19662 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19691 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19769 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19800 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19842 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19888 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19895 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19901 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19910 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19915 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19921 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19922 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19923 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19927 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19928 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19929 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19937 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19989 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20013 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20070 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20100 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20131 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20155 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20162 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20217 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20224 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20435 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20454 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20497 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20500 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20501 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20503 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20507 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20513 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20628 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20676 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20696 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20831 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20844 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20901 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21022 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21187 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21230 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21430 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21451 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21453 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21464 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21483 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21514 | 1 | — | 0310-3d-plot-3.js |
| pp | 21516 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21519 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21526 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21536 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21543 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21581 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21621 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21629 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21636 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21666 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21668 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21675 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21692 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21706 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21781 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21896 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21966 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21995 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22048 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22073 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22132 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22144 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22396 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22400 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23183 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23196 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23217 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23248 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23468 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23469 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23471 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23480 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23481 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23483 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23486 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23487 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23493 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23504 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23505 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23518 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23551 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23563 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23583 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23606 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23630 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23651 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23666 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23686 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23711 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23721 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23744 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23773 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24297 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24303 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24305 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24324 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24382 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24386 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24392 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24400 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24412 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24614 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24617 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24620 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24621 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24622 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24648 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24655 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24667 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24676 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24696 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24719 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24725 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24729 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24748 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24786 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24830 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24864 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24866 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24867 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24873 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24875 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24887 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24900 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24912 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24923 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24942 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24955 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24977 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24984 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24996 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25001 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25046 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25074 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25089 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25126 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25194 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25405 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25430 | 14 | — | 0380-user-definitions.js |
| noteNames | 25445 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25461 | 26 | — | 0380-user-definitions.js |
| renameDef | 25491 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25500 | 1 | — | 0380-user-definitions.js |
| openDefs | 25501 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25648 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25656 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25675 | 9 | — | 0390-exchange-rates.js |
| openRates | 25684 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25718 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25728 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25729 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25738 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25749 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25759 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25803 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25823 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25834 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25847 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25860 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25861 | 28 | — | 0400-history-search-selection.js |
| selKey | 25894 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25895 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25919 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25944 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25952 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25980 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25988 | 12 | — | 0400-history-search-selection.js |
| selMore | 26000 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26073 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26078 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26090 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26091 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26107 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26116 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26141 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26166 | 12 | — | 0410-memory-keys.js |
| showMemory | 26178 | 6 | — | 0410-memory-keys.js |
| memOp | 26190 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26207 | 3 | — | 0410-memory-keys.js |
| memAdd | 26210 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26260 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26277 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26287 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26293 | 5 | — | 0420-what-is-new.js |
| closeNews | 26300 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26301 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26346 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26369 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26370 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26373 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26384 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26386 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26415 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26425 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26430 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26439 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26489 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26491 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26507 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26516 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26525 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26543 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26565 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26583 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26592 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26609 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26612 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26618 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26627 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26637 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26648 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26671 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26692 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26693 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26707 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26713 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26719 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26734 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26838 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26845 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26873 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26879 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26888 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26895 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26904 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26909 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26914 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26915 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26916 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26925 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26930 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26941 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26948 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26972 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26975 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26992 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27023 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27030 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27033 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27036 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27040 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27051 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27070 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27285 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27303 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27305 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27313 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27316 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27325 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27332 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27339 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27367 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27368 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27372 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27384 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27398 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27460 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27493 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27582 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27595 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27628 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27691 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27693 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27729 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27736 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27738 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27739 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27741 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27741 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27742 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27744 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27746 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27747 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27750 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27754 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27754 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27756 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27757 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27758 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27760 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27762 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27775 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27781 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27784 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27785 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27789 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27850 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27860 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27870 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27973 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28048 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28098 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28171 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28211 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28216 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28222 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28280 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28287 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28289 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28309 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28310 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28311 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28313 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28316 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28317 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28363 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28378 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28382 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28388 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28394 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28440 | 1 | — | 0450-conversion.js |
| fuelFrom | 28441 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28444 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28463 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28465 | 5 | — | 0460-statistics-1.js |
| statNum | 28471 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28486 | 5 | — | 0460-statistics-1.js |
| statVal | 28495 | 4 | — | 0460-statistics-1.js |
| statPlain | 28507 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28518 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28530 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28542 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28555 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28562 | 4 | — | 0460-statistics-1.js |
| statMedian | 28572 | 1 | — | 0460-statistics-1.js |
| statSum | 28576 | 5 | — | 0460-statistics-1.js |
| statOne | 28582 | 17 | — | 0460-statistics-1.js |
| allSame | 28602 | 1 | — | 0460-statistics-1.js |
| statLine | 28605 | 17 | — | 0460-statistics-1.js |
| statR2 | 28624 | 10 | — | 0460-statistics-1.js |
| statModels | 28635 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28754 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28764 | 14 | — | 0460-statistics-1.js |
| slipKey | 28806 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28808 | 155 | — | 0460-statistics-1.js |
| importDecode | 28978 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28995 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29016 | 7 | — | 0460-statistics-1.js |
| importParse | 29024 | 33 | — | 0460-statistics-1.js |
| importFailText | 29057 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29068 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29083 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29158 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29182 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29188 | 2 | — | 0460-statistics-1.js |
| noteWord | 29191 | 1 | — | 0460-statistics-1.js |
| noteUses | 29193 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29207 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29870 | 9 | — | 0460-statistics-1.js |
| DISTS | 29880 | 7 | — | 0460-statistics-1.js |
| distCheck | 29889 | 7 | — | 0460-statistics-1.js |
| distPdf | 29897 | 14 | — | 0460-statistics-1.js |
| distMoments | 29932 | 7 | — | 0470-statistics-2.js |
| distRange | 29939 | 8 | — | 0470-statistics-2.js |
| distExpr | 29953 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29970 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30013 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30041 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30057 | 8 | — | 0470-statistics-2.js |
| tickNum | 30065 | 1 | — | 0470-statistics-2.js |
| binStep | 30069 | 10 | — | 0470-statistics-2.js |
| statPoly | 30080 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30101 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30103 | 1 | — | 0470-statistics-2.js |
| statsNow | 30109 | 1 | — | 0470-statistics-2.js |
| statsWith | 30116 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30128 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30151 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30165 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30902 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31267 | 1 | — | 0480-tools-1.js |
| toolMatches | 31268 | 6 | — | 0480-tools-1.js |
| toolTexts | 31279 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31292 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31301 | 4 | — | 0480-tools-1.js |
| toolMoment | 31310 | 1 | — | 0480-tools-1.js |
| toolCopy | 31311 | 1 | — | 0480-tools-1.js |
| toolKeep | 31312 | 1 | — | 0480-tools-1.js |
| toolMemo | 31314 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31315 | 1 | — | 0480-tools-1.js |
| itApi | 31316 | 8 | — | 0480-tools-1.js |
| loadCAD | 31325 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31331 | 4 | — | 0480-tools-1.js |
| cadApi | 31335 | 12 | — | 0480-tools-1.js |
| openCAD | 31347 | 4 | — | 0480-tools-1.js |
| pickCad | 31353 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31378 | 8 | — | 0480-tools-1.js |
| cadArrived | 31386 | 26 | — | 0480-tools-1.js |
| loadAR | 31413 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31416 | 4 | — | 0480-tools-1.js |
| arApi | 31422 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31429 | 3 | — | 0480-tools-1.js |
| loadTech | 31435 | 4 | — | 0480-tools-1.js |
| jsonOf | 31439 | 1 | — | 0480-tools-1.js |
| techApi | 31440 | 23 | — | 0480-tools-1.js |
| openTech | 31463 | 3 | — | 0480-tools-1.js |
| addToolLine | 31468 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31481 | 1 | — | 0480-tools-1.js |
| itKindOf | 31486 | 15 | — | 0480-tools-1.js |
| itWork | 31501 | 4 | — | 0480-tools-1.js |
| itPreview | 31506 | 8 | — | 0480-tools-1.js |
| itCommit | 31515 | 8 | — | 0480-tools-1.js |
| updateItBand | 31526 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31542 | 3 | — | 0480-tools-1.js |
| useTool | 31545 | 11 | — | 0480-tools-1.js |
| toolRow | 31556 | 5 | — | 0480-tools-1.js |
| openTools | 31561 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31604 | 2 | — | 0480-tools-1.js |
| PV | 31607 | 23 | — | 0480-tools-1.js |
| PHYS | 31632 | 144 | — | 0480-tools-1.js |
| sigDigits | 31777 | 8 | — | 0480-tools-1.js |
| sigRound | 31787 | 13 | — | 0480-tools-1.js |
| unitShow | 31801 | 1 | — | 0480-tools-1.js |
| supNum | 31802 | 1 | — | 0480-tools-1.js |
| unitDim | 31805 | 8 | — | 0480-tools-1.js |
| physValue | 31815 | 11 | — | 0480-tools-1.js |
| physParse | 31827 | 6 | — | 0480-tools-1.js |
| physSolve | 31834 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31874 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 32073 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32074 | 1 | — | 0480-tools-1.js |
| prRng | 32077 | 5 | — | 0480-tools-1.js |
| prGcd | 32082 | 1 | — | 0480-tools-1.js |
| prQ | 32083 | 1 | — | 0480-tools-1.js |
| prQtext | 32084 | 1 | — | 0480-tools-1.js |
| prPoly | 32087 | 9 | — | 0480-tools-1.js |
| prMake | 32097 | 75 | — | 0480-tools-1.js |
| prSteps | 32173 | 1 | — | 0480-tools-1.js |
| prAsk | 32174 | 6 | — | 0480-tools-1.js |
| prAnswer | 32181 | 8 | — | 0480-tools-1.js |
| prParts | 32190 | 7 | — | 0480-tools-1.js |
| prJudge | 32198 | 23 | — | 0480-tools-1.js |
| prHint | 32222 | 11 | — | 0480-tools-1.js |
| prRedo | 32233 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32234 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32235 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32239 | 2 | — | 0480-tools-1.js |
| prIsIT | 32241 | 1 | — | 0480-tools-1.js |
| prSub | 32242 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32243 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32244 | 76 | — | 0480-tools-1.js |
| prAskIT | 32320 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32346 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32358 | 18 | — | 0480-tools-1.js |
| prHintIT | 32377 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32405 | 32 | — | 0480-tools-1.js |
| itGoName | 32553 | 6 | — | 0490-tools-2.js |
| itGo | 32559 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32564 | 23 | — | 0490-tools-2.js |
| openITIndex | 32587 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32601 | 13 | — | 0490-tools-2.js |
| prPrint | 32614 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32624 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32734 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32818 | 1 | — | 0490-tools-2.js |
| cardOf | 32827 | 1 | — | 0490-tools-2.js |
| levelName | 32828 | 1 | — | 0490-tools-2.js |
| openLearn | 32829 | 30 | — | 0490-tools-2.js |
| cardGraph | 32860 | 34 | — | 0490-tools-2.js |
| cardExample | 32897 | 18 | — | 0490-tools-2.js |
| cardSection | 32915 | 1 | — | 0490-tools-2.js |
| symLearned | 32932 | 1 | — | 0490-tools-2.js |
| symDictInto | 32933 | 26 | — | 0490-tools-2.js |
| symExample | 32961 | 5 | — | 0490-tools-2.js |
| symSlider | 32967 | 25 | — | 0490-tools-2.js |
| openSymCard | 32993 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33020 | 33 | — | 0490-tools-2.js |
| openCard | 33054 | 34 | — | 0490-tools-2.js |
| autoArgs | 33089 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33099 | 27 | — | 0490-tools-2.js |
| keyWhere | 33130 | 8 | — | 0490-tools-2.js |
| howShown | 33138 | 1 | — | 0490-tools-2.js |
| howGo | 33139 | 1 | — | 0490-tools-2.js |
| howRow | 33140 | 9 | — | 0490-tools-2.js |
| cardForLine | 33150 | 24 | — | 0490-tools-2.js |
| cardKeys | 33175 | 1 | — | 0490-tools-2.js |
| cardHow | 33180 | 7 | — | 0490-tools-2.js |
| lsE | 33188 | 1 | — | 0490-tools-2.js |
| lsS | 33189 | 1 | — | 0490-tools-2.js |
| lessonFill | 33200 | 10 | — | 0490-tools-2.js |
| prHow | 33211 | 1 | — | 0490-tools-2.js |
| unitSheet | 33214 | 10 | — | 0490-tools-2.js |
| newestLine | 33227 | 1 | — | 0490-tools-2.js |
| openToolId | 33228 | 1 | — | 0490-tools-2.js |
| open3dTry | 33229 | 7 | — | 0490-tools-2.js |
| needLine | 33236 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33237 | 36 | — | 0490-tools-2.js |
| openAppCard | 33273 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33292 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33297 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33305 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33317 | 8 | — | 0500-lists.js |
| openLists | 33325 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33335 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33394 | 2 | — | 0510-result-actions.js |
| copyActs | 33396 | 1 | — | 0510-result-actions.js |
| valueSheet | 33397 | 6 | — | 0510-result-actions.js |
| resultSheet | 33405 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33419 | 7 | — | 0510-result-actions.js |
| keepResult | 33431 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33598 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33800 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33836 | 10 | — | 0520-settings.js |
| fitBar | 33852 | 8 | — | 0520-settings.js |
| fitEntry | 33870 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33886 | 10 | — | 0520-settings.js |
| precisionSheet | 33897 | 14 | — | 0520-settings.js |
| cycle | 33911 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33937 | 5 | — | 0530-about.js |
| shareApp | 33943 | 6 | — | 0530-about.js |
| sendFeedback | 33951 | 9 | — | 0530-about.js |
| openAbout | 33960 | 51 | — | 0530-about.js |
| loadLicenses | 34012 | 10 | — | 0530-about.js |
| openLicenses | 34022 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34052 | 1 | — | 0540-pro.js |
| proPrompt | 34058 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34095 | 5 | — | 0540-pro.js |
| openTerms | 34103 | 1 | — | 0540-pro.js |
| cautionLine | 34109 | 4 | — | 0540-pro.js |
| joinSentences | 34114 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34119 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34131 | 1 | — | 0540-pro.js |
| PRO_LINE | 34133 | 24 | — | 0540-pro.js |
| PRO_INFO | 34158 | 32 | — | 0540-pro.js |
| proFeatures | 34194 | 7 | — | 0540-pro.js |
| proIco | 34224 | 6 | — | 0540-pro.js |
| freeFeatures | 34231 | 6 | — | 0540-pro.js |
| openPro | 34237 | 7 | — | 0540-pro.js |
| proStrip | 34248 | 18 | — | 0540-pro.js |
| fillPro | 34266 | 78 | — | 0540-pro.js |
| buyPro | 34344 | 4 | — | 0540-pro.js |
| restorePro | 34348 | 5 | — | 0540-pro.js |
| proChanged | 34354 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34370 | 30 | — | 0550-export.js |
| plainNumber | 34405 | 4 | — | 0550-export.js |
| clearHistImport | 34417 | 4 | histImport | 0550-export.js |
| importHistory | 34421 | 6 | histImport | 0550-export.js |
| csvContext | 34442 | 6 | — | 0550-export.js |
| readContext | 34448 | 13 | — | 0550-export.js |
| mapSnapshot | 34461 | 1 | — | 0550-export.js |
| fitFormOk | 34466 | 1 | — | 0550-export.js |
| histArith | 34472 | 28 | — | 0550-export.js |
| histValueOk | 34500 | 1 | — | 0550-export.js |
| histDec | 34508 | 1 | — | 0550-export.js |
| histKindCell | 34516 | 1 | — | 0550-export.js |
| histValueCell | 34523 | 1 | — | 0550-export.js |
| histSolFits | 34526 | 9 | — | 0550-export.js |
| histValueFits | 34538 | 21 | — | 0550-export.js |
| histToolFromFile | 34563 | 15 | — | 0550-export.js |
| histKeyExpr | 34579 | 1 | — | 0550-export.js |
| histFromComma | 34581 | 7 | — | 0550-export.js |
| histFromFile | 34592 | 6 | — | 0550-export.js |
| histExprFromFile | 34601 | 4 | — | 0550-export.js |
| histMinute | 34607 | 1 | — | 0550-export.js |
| histFileSame | 34620 | 23 | — | 0550-export.js |
| histAnswerKey | 34646 | 6 | — | 0550-export.js |
| histSameLine | 34655 | 2 | — | 0550-export.js |
| renumberRead | 34661 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34676 | 6 | — | 0550-export.js |
| parseHistoryFile | 34683 | 91 | — | 0550-export.js |
| histCsvKey | 34799 | 1 | — | 0550-export.js |
| readHistoryFile | 34808 | 85 | histPinned | 0550-export.js |
| historyFileText | 34897 | 1 | — | 0550-export.js |
| exportHistory | 34900 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34931 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34936 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34944 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34954 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34960 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34969 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34987 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35017 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35040 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35047 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35082 | 7 | — | 0570-back-pause.js |
| resetKeys | 35093 | 5 | — | 0570-back-pause.js |
| resetSheet | 35098 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35123 | 12 | — | 0570-back-pause.js |
| undoReady | 35137 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35141 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35143 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35146 | 7 | — | 0570-back-pause.js |
| resetAll | 35153 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35183 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35189 | 10 | — | 0570-back-pause.js |
| resetUndo | 35199 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35259 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35268 | 4 | — | 0570-back-pause.js |
| plainObj | 35272 | 1 | — | 0570-back-pause.js |
| keptInner | 35274 | 1 | — | 0570-back-pause.js |
| nameOk | 35276 | 1 | — | 0570-back-pause.js |
| textOk | 35277 | 1 | — | 0570-back-pause.js |
| defVarOk | 35278 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35279 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35282 | 2 | — | 0570-back-pause.js |
| backupValue | 35285 | 53 | — | 0570-back-pause.js |
| backupCheck | 35341 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35390 | 4 | — | 0570-back-pause.js |
| utf8Size | 35415 | 10 | — | 0570-back-pause.js |
| megabytes | 35425 | 1 | — | 0570-back-pause.js |
| groupedInt | 35426 | 1 | — | 0570-back-pause.js |
| backupOver | 35428 | 35 | — | 0570-back-pause.js |
| backupData | 35464 | 23 | — | 0570-back-pause.js |
| backupExport | 35487 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35524 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35538 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35556 | 13 | — | 0570-back-pause.js |
| backupArrived | 35570 | 7 | — | 0570-back-pause.js |
| backupSheet | 35578 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35608 | 12 | — | 0570-back-pause.js |
| backupApply | 35620 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35668 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35669 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35702 | 3 | — | 0580-boot.js |
| activeSkin | 35705 | 1 | — | 0580-boot.js |
| skinFace | 35707 | 6 | — | 0580-boot.js |
| openSettingAt | 35714 | 8 | — | 0580-boot.js |
| openThemes | 35723 | 5 | — | 0580-boot.js |
| closeSkinTip | 35733 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35734 | 21 | skinTip | 0580-boot.js |
| tellBars | 35758 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35768 | 7 | — | 0580-boot.js |
| addKeyHint | 35776 | 4 | — | 0580-boot.js |
| syncKeyHints | 35780 | 6 | — | 0580-boot.js |
| fitKeyHints | 35788 | 13 | — | 0580-boot.js |
| applyTheme | 35802 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35833 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35857 | 20 | — | 0580-boot.js |
| chooseLanguage | 35880 | 5 | — | 0580-boot.js |
| langAutoLabel | 35886 | 5 | — | 0580-boot.js |
| langAutoNote | 35891 | 1 | — | 0580-boot.js |
| setLanguage | 35892 | 25 | — | 0580-boot.js |
| boot | 35941 | 28 | — | 0580-boot.js |
| startupMark | 35974 | 8 | — | 0580-boot.js |
| startEngine | 35982 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
