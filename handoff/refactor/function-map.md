# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,741、ページの関数の一番上の関数 1,603、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22917 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30725 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29754 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24303 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5249 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22661 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27612 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25731 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34234 | 205 | settings | 0520-settings.js |
| openPlot | 13549 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16467 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24948 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21747 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32483 | 193 | tools | 0480-tools-1.js |
| openWhole | 8984 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19061 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31463 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20740 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19827 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16690 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21539 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29354 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11316 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 26040 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32237 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17255 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16212 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15966 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14251 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21213 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11478 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1687 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2678 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27846 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1561 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10739 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1694 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2184 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2419 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26213 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8118 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2643 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26341 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29627 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1691 | 46 | 2 | keepLine, releaseKept |
| histSel | 1669 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1696 | 7 | 2 | liveCell, liveCellOff |
| page | 1978 | 7 | 2 | setPage, settingsChanged |
| sugData | 12392 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36369 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1669 | 4 | 2 | closeNews, showNews |
| memory | 1671 | 4 | 2 | memAdd, memOp |
| fromBand | 1697 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 539 | 3 | 2 | ansAgain, ansBack |
| committing | 5226 | 3 | 2 | commit, commitWork |
| stopping | 5226 | 3 | 2 | commit, commitWork |
| skinTip | 36434 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1669 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1696 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1767 | 2 | 2 | autoFold, foldKeys |
| refitT | 755 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 836 | 1 | 2 | openSettings, saveSettings |
| livePending | 1695 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5226 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11851 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12392 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35055 | 1 | 2 | clearHistImport, importHistory |
| S | 804 | 80 | 1 | openSettings |
| NF | 875 | 45 | 1 | applyNumFmt |
| commaMode | 875 | 35 | 1 | applyNumFmt |
| engineReady | 3243 | 11 | 1 | startEngine |
| ansNos | 1578 | 8 | 1 | setAnsNos |
| PRO | 1128 | 6 | 1 | proChanged |
| keysFolded | 2228 | 6 | 1 | foldKeys |
| dualKeys | 2184 | 5 | 1 | applyDualKeys |
| histTouching | 1710 | 4 | 1 | histTouchEnd |
| rpnKeys | 2137 | 4 | 1 | buildKeypad |
| digitsSeen | 27056 | 4 | 1 | digitsMark |
| histReveal | 1700 | 3 | 1 | revealHistLine |
| pinch | 1827 | 3 | 1 | bindPinch |
| engineName | 34568 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 549 | 2 | 1 | setAnsFromPage |
| liveRes | 1695 | 2 | 1 | showPreview |
| progEl | 2356 | 2 | 1 | progBand |
| previewTimer | 3243 | 2 | 1 | exprChanged |
| busyTimer | 5226 | 2 | 1 | commitWork |
| flashTimer | 5523 | 2 | 1 | flashRecorded |
| heldTimer | 362 | 1 | 1 | heldNote |
| fitScales | 755 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 332 | 1 | — | 0020-helpers.js |
| trf | 335 | 1 | — | 0020-helpers.js |
| debounce | 340 | 1 | — | 0020-helpers.js |
| vibrate | 341 | 1 | — | 0020-helpers.js |
| own | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 363 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 368 | 4 | — | 0020-helpers.js |
| copyText | 374 | 4 | — | 0020-helpers.js |
| openUrl | 378 | 4 | — | 0020-helpers.js |
| manualLang | 392 | 1 | — | 0020-helpers.js |
| manualUrl | 393 | 1 | — | 0020-helpers.js |
| manualPdf | 394 | 1 | — | 0020-helpers.js |
| loadManual | 395 | 11 | — | 0020-helpers.js |
| openManualWeb | 407 | 4 | — | 0020-helpers.js |
| openManual | 412 | 13 | — | 0020-helpers.js |
| renderManual | 425 | 32 | — | 0020-helpers.js |
| manualGo | 457 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 555 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 733 | 1 | — | 0040-settings.js |
| clampText | 734 | 1 | — | 0040-settings.js |
| textFactor | 735 | 1 | — | 0040-settings.js |
| textScale | 736 | 1 | — | 0040-settings.js |
| histScale | 737 | 1 | — | 0040-settings.js |
| wrapMode | 745 | 1 | — | 0040-settings.js |
| wrapChars | 746 | 1 | — | 0040-settings.js |
| applyWrap | 747 | 5 | — | 0040-settings.js |
| applyTextSize | 756 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 772 | 5 | refitT | 0040-settings.js |
| setTextFactor | 779 | 8 | — | 0040-settings.js |
| saveSettings | 837 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 857 | 4 | — | 0050-number-format.js |
| localeFormat | 864 | 11 | — | 0050-number-format.js |
| groupLike | 882 | 14 | — | 0050-number-format.js |
| applyNumFmt | 897 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 929 | 14 | — | 0050-number-format.js |
| isDigit | 943 | 1 | — | 0050-number-format.js |
| ungroupDots | 949 | 5 | — | 0050-number-format.js |
| toInternal | 954 | 10 | — | 0050-number-format.js |
| basedPoint | 965 | 1 | — | 0050-number-format.js |
| toDisplay | 967 | 8 | — | 0050-number-format.js |
| mathSource | 992 | 13 | — | 0050-number-format.js |
| commaMath | 1006 | 17 | — | 0050-number-format.js |
| decSign | 1024 | 1 | — | 0050-number-format.js |
| digitSpaces | 1036 | 22 | — | 0050-number-format.js |
| groupedRun | 1061 | 11 | — | 0050-number-format.js |
| inverseProblem | 1075 | 7 | — | 0050-number-format.js |
| formatProblem | 1083 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1129 | 8 | — | 0060-pro.js |
| proOffered | 1137 | 1 | — | 0060-pro.js |
| hasPro | 1138 | 1 | — | 0060-pro.js |
| proGate | 1209 | 6 | — | 0060-pro.js |
| maxPrecision | 1215 | 1 | — | 0060-pro.js |
| try3dLeft | 1225 | 4 | — | 0060-pro.js |
| can3d | 1229 | 1 | — | 0060-pro.js |
| may3d | 1231 | 1 | — | 0060-pro.js |
| open3dOk | 1233 | 6 | — | 0060-pro.js |
| startTry3d | 1239 | 6 | — | 0060-pro.js |
| endTry3d | 1246 | 7 | — | 0060-pro.js |
| showTry3d | 1253 | 1 | — | 0060-pro.js |
| trycadLeft | 1258 | 1 | — | 0060-pro.js |
| trycadMark | 1262 | 1 | — | 0060-pro.js |
| trycadWasOn | 1263 | 1 | — | 0060-pro.js |
| cadOk | 1264 | 12 | — | 0060-pro.js |
| endTrycad | 1276 | 6 | — | 0060-pro.js |
| left3d | 1284 | 6 | — | 0060-pro.js |
| reviewApi | 1314 | 4 | — | 0060-pro.js |
| reviewRec | 1318 | 1 | — | 0060-pro.js |
| installTime | 1326 | 6 | — | 0060-pro.js |
| reviewWhy | 1333 | 22 | — | 0060-pro.js |
| reviewMoment | 1356 | 6 | — | 0060-pro.js |
| askReview | 1362 | 6 | — | 0060-pro.js |
| reviewNote | 1368 | 1 | — | 0060-pro.js |
| noteUse | 1374 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1379 | 9 | — | 0060-pro.js |
| reviewDone | 1389 | 7 | — | 0060-pro.js |
| decimalsOnly | 1403 | 1 | — | 0060-pro.js |
| optsFor | 1404 | 4 | — | 0060-pro.js |
| addNotes | 1411 | 4 | — | 0060-pro.js |
| exactBeside | 1418 | 4 | — | 0060-pro.js |
| plainerForms | 1422 | 16 | — | 0060-pro.js |
| engineOpts | 1438 | 7 | — | 0060-pro.js |
| timeLimit | 1468 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1486 | 14 | — | 0070-history.js |
| histLineCheck | 1526 | 16 | — | 0070-history.js |
| validAnsNo | 1542 | 1 | — | 0070-history.js |
| histNoOf | 1560 | 1 | — | 0070-history.js |
| numberLines | 1563 | 6 | histNo | 0070-history.js |
| ansSkip | 1577 | 1 | — | 0070-history.js |
| setAnsNos | 1586 | 4 | ansNos | 0070-history.js |
| ansOf | 1592 | 13 | — | 0070-history.js |
| ansFollowHistory | 1607 | 12 | — | 0070-history.js |
| ansNowIndex | 1620 | 6 | — | 0070-history.js |
| toAsk | 1641 | 1 | — | 0070-history.js |
| askUses | 1642 | 16 | — | 0070-history.js |
| saveHistoryNow | 1659 | 1 | — | 0070-history.js |
| trimHistory | 1662 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1721 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1727 | 1 | — | 0080-elements-1.js |
| histUser | 1728 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1729 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1755 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1770 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1781 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1803 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1809 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1828 | 1 | — | 0080-elements-1.js |
| pinchApply | 1831 | 9 | — | 0080-elements-1.js |
| freezeLong | 1844 | 9 | — | 0080-elements-1.js |
| thawLong | 1853 | 1 | — | 0080-elements-1.js |
| bindPinch | 1854 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1964 | 1 | — | 0080-elements-1.js |
| makeKey | 2003 | 44 | — | 0080-elements-1.js |
| bindPress | 2050 | 26 | — | 0080-elements-1.js |
| openVarPop | 2079 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2093 | 1 | — | 0080-elements-1.js |
| symPage | 2097 | 23 | — | 0080-elements-1.js |
| symFields | 2121 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2138 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2186 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2209 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2210 | 12 | — | 0080-elements-1.js |
| foldKeys | 2229 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2245 | 35 | — | 0080-elements-1.js |
| setPage | 2280 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2293 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2306 | 9 | — | 0080-elements-1.js |
| progOn | 2326 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2327 | 4 | — | 0080-elements-1.js |
| progType | 2332 | 7 | — | 0080-elements-1.js |
| progInt | 2340 | 5 | — | 0080-elements-1.js |
| progParts | 2345 | 11 | — | 0080-elements-1.js |
| progBand | 2357 | 10 | progEl | 0080-elements-1.js |
| progSave | 2367 | 1 | — | 0080-elements-1.js |
| rpnClean | 2383 | 9 | — | 0080-elements-1.js |
| rpnItem | 2393 | 8 | — | 0080-elements-1.js |
| rpnLine | 2402 | 1 | — | 0080-elements-1.js |
| rpnFill | 2404 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2411 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2418 | 1 | — | 0080-elements-1.js |
| rpnSave | 2420 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2421 | 1 | — | 0080-elements-1.js |
| rpnKey | 2425 | 7 | — | 0080-elements-1.js |
| rpnArg | 2435 | 14 | — | 0080-elements-1.js |
| rpnWork | 2452 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2462 | 1 | — | 0080-elements-1.js |
| rpnTake | 2463 | 15 | — | 0080-elements-1.js |
| rpnOp | 2478 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2503 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2514 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2525 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2531 | 7 | — | 0080-elements-1.js |
| rpnShown | 2542 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2555 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2586 | 6 | — | 0080-elements-1.js |
| progRefresh | 2593 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2598 | 37 | — | 0080-elements-1.js |
| offerUndo | 2644 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2649 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2667 | 8 | — | 0080-elements-1.js |
| tgt | 2679 | 1 | — | 0080-elements-1.js |
| targetChanged | 2680 | 1 | — | 0080-elements-1.js |
| boxSelected | 2682 | 1 | — | 0080-elements-1.js |
| insert | 2683 | 32 | — | 0080-elements-1.js |
| naturalKey | 2720 | 17 | — | 0080-elements-1.js |
| naturalMove | 2739 | 11 | — | 0080-elements-1.js |
| mlOn | 2757 | 1 | — | 0080-elements-1.js |
| mlSetup | 2768 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2797 | 1 | — | 0080-elements-1.js |
| mlFromField | 2800 | 12 | — | 0080-elements-1.js |
| mlChanged | 2813 | 12 | — | 0080-elements-1.js |
| mlWords | 2826 | 5 | — | 0080-elements-1.js |
| mlTeX | 2836 | 15 | — | 0080-elements-1.js |
| mlInsert | 2852 | 11 | — | 0080-elements-1.js |
| mlAction | 2864 | 9 | — | 0080-elements-1.js |
| action | 2873 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2963 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3081 | 14 | — | 0080-elements-1.js |
| autosize | 3095 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3117 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3124 | 15 | — | 0080-elements-1.js |
| revealX | 3139 | 15 | — | 0080-elements-1.js |
| focusExpr | 3154 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3172 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3205 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3221 | 12 | — | 0090-elements-2.js |
| normalizeField | 3233 | 7 | — | 0090-elements-2.js |
| noteField | 3250 | 9 | — | 0090-elements-2.js |
| stepField | 3259 | 13 | — | 0090-elements-2.js |
| syncTyping | 3274 | 1 | — | 0090-elements-2.js |
| exprChanged | 3275 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3296 | 1 | — | 0090-elements-2.js |
| asRead | 3297 | 1 | — | 0090-elements-2.js |
| treeProblem | 3299 | 15 | — | 0090-elements-2.js |
| isOpen | 3315 | 1 | — | 0090-elements-2.js |
| updateMathView | 3319 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3349 | 8 | — | 0090-elements-2.js |
| mathMarks | 3360 | 9 | — | 0090-elements-2.js |
| naturalSource | 3372 | 8 | — | 0090-elements-2.js |
| revealAt | 3380 | 10 | — | 0090-elements-2.js |
| revealIn | 3391 | 5 | — | 0090-elements-2.js |
| inputNotes | 3431 | 82 | — | 0090-elements-2.js |
| withNotes | 3514 | 10 | — | 0090-elements-2.js |
| previewFor | 3526 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3553 | 9 | — | 0090-elements-2.js |
| previewRefs | 3565 | 9 | — | 0090-elements-2.js |
| runPreview | 3574 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3611 | 16 | — | 0090-elements-2.js |
| shownText | 3628 | 6 | — | 0090-elements-2.js |
| displayResult | 3634 | 6 | — | 0090-elements-2.js |
| copyResultText | 3642 | 5 | — | 0090-elements-2.js |
| latexOf | 3650 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3684 | 20 | — | 0090-elements-2.js |
| ungroupText | 3706 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3712 | 4 | — | 0090-elements-2.js |
| resultText | 3716 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3727 | 40 | — | 0090-elements-2.js |
| supText | 3780 | 1 | — | 0090-elements-2.js |
| topApprox | 3782 | 13 | — | 0090-elements-2.js |
| resultLines | 3796 | 7 | — | 0090-elements-2.js |
| hasUnits | 3804 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3810 | 7 | — | 0090-elements-2.js |
| numberNodes | 3820 | 41 | — | 0090-elements-2.js |
| plainInto | 3862 | 14 | — | 0090-elements-2.js |
| groupText | 3882 | 14 | — | 0090-elements-2.js |
| mathWords | 3900 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3964 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3995 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4032 | 7 | — | 0090-elements-2.js |
| showResult | 4039 | 20 | — | 0090-elements-2.js |
| showReply | 4059 | 1 | — | 0090-elements-2.js |
| fitLines | 4062 | 27 | — | 0090-elements-2.js |
| isMathWord | 4092 | 1 | — | 0090-elements-2.js |
| mathResult | 4095 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4236 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4237 | 6 | — | 0090-elements-2.js |
| endsOpen | 4244 | 1 | — | 0090-elements-2.js |
| localMessage | 4245 | 13 | — | 0090-elements-2.js |
| sayable | 4266 | 1 | — | 0090-elements-2.js |
| POLE | 4267 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4268 | 1 | — | 0090-elements-2.js |
| typedCall | 4270 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4281 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4293 | 1 | — | 0100-giac-1.js |
| casKind | 4294 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4313 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4325 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4335 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4345 | 10 | — | 0100-giac-1.js |
| casHint | 4356 | 13 | — | 0100-giac-1.js |
| casLoad | 4372 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4376 | 9 | — | 0100-giac-1.js |
| casFailText | 4387 | 1 | — | 0100-giac-1.js |
| casPlain | 4394 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4395 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4400 | 6 | — | 0100-giac-1.js |
| casSame | 4408 | 5 | — | 0100-giac-1.js |
| casNum | 4429 | 6 | — | 0100-giac-1.js |
| casClose | 4437 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4442 | 1 | — | 0100-giac-1.js |
| listOf | 4443 | 1 | — | 0100-giac-1.js |
| casCheck | 4444 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4552 | 5 | — | 0100-giac-1.js |
| casDefinite | 4562 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4614 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4646 | 23 | — | 0100-giac-1.js |
| topSplit | 4670 | 9 | — | 0100-giac-1.js |
| casAngled | 4685 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4691 | 12 | — | 0100-giac-1.js |
| casSigned | 4706 | 9 | — | 0100-giac-1.js |
| casTry | 4715 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4850 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4871 | 58 | — | 0100-giac-1.js |
| topArgs | 4930 | 10 | — | 0100-giac-1.js |
| orderNote | 4944 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4947 | 1 | — | 0100-giac-1.js |
| engineForm | 4948 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4949 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4950 | 44 | — | 0100-giac-1.js |
| exactAgain | 5005 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5016 | 31 | — | 0100-giac-1.js |
| QUANTITY | 5053 | 15 | — | 0100-giac-1.js |
| quantityName | 5068 | 1 | — | 0100-giac-1.js |
| dimText | 5070 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5082 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5087 | 25 | — | 0100-giac-1.js |
| showPreview | 5120 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5132 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5133 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5134 | 36 | — | 0100-giac-1.js |
| inchHint | 5173 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5184 | 1 | — | 0100-giac-1.js |
| symbolNote | 5187 | 20 | — | 0100-giac-1.js |
| inchNote | 5207 | 11 | — | 0100-giac-1.js |
| cutMessage | 5219 | 6 | — | 0100-giac-1.js |
| commit | 5237 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5249 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5517 | 1 | — | 0100-giac-1.js |
| keptStale | 5518 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5520 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5524 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5531 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5575 | 19 | — | 0100-giac-1.js |
| releaseKept | 5596 | 31 | kept | 0100-giac-1.js |
| keptCut | 5633 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5681 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5705 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5715 | 16 | — | 0100-giac-1.js |
| definitionMade | 5731 | 30 | — | 0100-giac-1.js |
| setInput | 5761 | 8 | — | 0100-giac-1.js |
| hasAns | 5775 | 1 | — | 0110-giac-2.js |
| ansResolved | 5776 | 13 | — | 0110-giac-2.js |
| ansAgain | 5794 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5818 | 7 | — | 0110-giac-2.js |
| announce | 5850 | 7 | — | 0110-giac-2.js |
| formBoxes | 5883 | 1 | — | 0110-giac-2.js |
| cfRow | 5885 | 1 | — | 0110-giac-2.js |
| cfCol | 5886 | 1 | — | 0110-giac-2.js |
| cfOp | 5887 | 1 | — | 0110-giac-2.js |
| cfBig | 5888 | 1 | — | 0110-giac-2.js |
| cfT | 5889 | 1 | — | 0110-giac-2.js |
| cfLbl | 5890 | 1 | — | 0110-giac-2.js |
| textWidth | 5990 | 1 | — | 0110-giac-2.js |
| cfTeX | 5992 | 1 | — | 0110-giac-2.js |
| renderTeX | 5993 | 4 | — | 0110-giac-2.js |
| scanBox | 6001 | 11 | — | 0110-giac-2.js |
| boxText | 6013 | 5 | — | 0110-giac-2.js |
| isName | 6018 | 1 | — | 0110-giac-2.js |
| asUnknown | 6021 | 5 | — | 0110-giac-2.js |
| formUnknown | 6029 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6031 | 9 | — | 0110-giac-2.js |
| formVar | 6041 | 5 | — | 0110-giac-2.js |
| formValue | 6046 | 10 | — | 0110-giac-2.js |
| eqNames | 6057 | 4 | — | 0110-giac-2.js |
| countEq | 6061 | 1 | — | 0110-giac-2.js |
| formProblems | 6063 | 36 | — | 0110-giac-2.js |
| formMissing | 6100 | 9 | — | 0110-giac-2.js |
| openForm | 6110 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6233 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6295 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6319 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6369 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6373 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6408 | 7 | — | 0110-giac-2.js |
| showCellPos | 6415 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6420 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6448 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6458 | 1 | — | 0110-giac-2.js |
| buildEquations | 6459 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6493 | 2 | — | 0110-giac-2.js |
| removeEquation | 6495 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6506 | 6 | — | 0110-giac-2.js |
| eqSide | 6513 | 5 | — | 0110-giac-2.js |
| solveExpr | 6518 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6532 | 4 | — | 0110-giac-2.js |
| closeForm | 6536 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6548 | 4 | — | 0110-giac-2.js |
| focusBox | 6555 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6564 | 11 | — | 0110-giac-2.js |
| formEnter | 6578 | 17 | — | 0110-giac-2.js |
| formChanged | 6595 | 67 | — | 0110-giac-2.js |
| revealResult | 6666 | 14 | — | 0110-giac-2.js |
| formInsert | 6681 | 17 | — | 0110-giac-2.js |
| formCalculate | 6698 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6731 | 8 | — | 0110-giac-2.js |
| formRestore | 6739 | 8 | — | 0110-giac-2.js |
| formRemember | 6748 | 19 | — | 0110-giac-2.js |
| keepDraft | 6770 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6775 | 5 | — | 0110-giac-2.js |
| formStep | 6781 | 14 | — | 0110-giac-2.js |
| formClear | 6795 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6806 | 23 | — | 0110-giac-2.js |
| matrixCells | 6830 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6840 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6853 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6870 | 11 | — | 0110-giac-2.js |
| pasteValue | 6883 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6891 | 10 | — | 0110-giac-2.js |
| pastedValues | 6902 | 12 | — | 0110-giac-2.js |
| pasteText | 6916 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6922 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6989 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6998 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7027 | 27 | — | 0110-giac-2.js |
| parseBlock | 7054 | 17 | — | 0110-giac-2.js |
| formPaste | 7071 | 42 | — | 0110-giac-2.js |
| splitTop | 7115 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7126 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7169 | 8 | — | 0110-giac-2.js |
| hasX | 7183 | 1 | — | 0110-giac-2.js |
| r6 | 7184 | 1 | — | 0110-giac-2.js |
| eqVars | 7185 | 4 | — | 0110-giac-2.js |
| formGraphable | 7189 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7209 | 11 | — | 0110-giac-2.js |
| around | 7220 | 1 | — | 0110-giac-2.js |
| pairText | 7221 | 1 | — | 0110-giac-2.js |
| formGraph | 7222 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7306 | 11 | — | 0120-giac-3.js |
| plotSystem | 7318 | 15 | — | 0120-giac-3.js |
| matrixRows | 7344 | 15 | — | 0120-giac-3.js |
| graphRoute | 7359 | 32 | — | 0120-giac-3.js |
| graphOf | 7391 | 23 | — | 0120-giac-3.js |
| graphLabel | 7415 | 2 | — | 0120-giac-3.js |
| plottable | 7422 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7431 | 1 | — | 0120-giac-3.js |
| beforeClose | 7433 | 4 | — | 0120-giac-3.js |
| selectBox | 7439 | 17 | — | 0120-giac-3.js |
| firstPart | 7458 | 5 | — | 0120-giac-3.js |
| referenceParts | 7476 | 1 | — | 0120-giac-3.js |
| referenceText | 7477 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7478 | 1 | — | 0120-giac-3.js |
| lineRefs | 7480 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7481 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7503 | 16 | — | 0120-giac-3.js |
| rowValue | 7549 | 7 | — | 0120-giac-3.js |
| insertText | 7559 | 7 | — | 0120-giac-3.js |
| wrapValue | 7566 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7580 | 7 | — | 0120-giac-3.js |
| roundHowText | 7588 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7594 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7619 | 4 | — | 0120-giac-3.js |
| halfUlp | 7624 | 6 | — | 0120-giac-3.js |
| keptValue | 7637 | 7 | — | 0120-giac-3.js |
| applyUnc | 7646 | 10 | — | 0120-giac-3.js |
| settlePM | 7660 | 1 | — | 0120-giac-3.js |
| settleUnc | 7665 | 21 | — | 0120-giac-3.js |
| pmRight | 7704 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7705 | 1 | — | 0120-giac-3.js |
| lossKind | 7706 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7721 | 1 | — | 0120-giac-3.js |
| lossFound | 7724 | 17 | — | 0120-giac-3.js |
| settleLoss | 7743 | 31 | — | 0120-giac-3.js |
| lossPreview | 7776 | 6 | — | 0120-giac-3.js |
| decParts | 7784 | 6 | — | 0120-giac-3.js |
| sigDigits | 7791 | 1 | — | 0120-giac-3.js |
| roundSig | 7793 | 12 | — | 0120-giac-3.js |
| decAgree | 7806 | 7 | — | 0120-giac-3.js |
| curPrecision | 7814 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7818 | 1 | — | 0120-giac-3.js |
| ansBack | 7834 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7852 | 1 | — | 0120-giac-3.js |
| bigGet | 7858 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7861 | 1 | — | 0120-giac-3.js |
| bigTried | 7862 | 1 | — | 0120-giac-3.js |
| hpGet | 7863 | 1 | — | 0120-giac-3.js |
| selUnc | 7867 | 5 | — | 0120-giac-3.js |
| lineUsable | 7873 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7875 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7879 | 5 | — | 0120-giac-3.js |
| refApprox | 7885 | 12 | — | 0120-giac-3.js |
| refineRefs | 7901 | 31 | — | 0120-giac-3.js |
| askExact | 7938 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7945 | 10 | — | 0120-giac-3.js |
| knowSure | 7957 | 17 | — | 0120-giac-3.js |
| sureRefs | 7975 | 1 | — | 0120-giac-3.js |
| lineAgain | 7981 | 1 | — | 0120-giac-3.js |
| bigExact | 7982 | 29 | — | 0120-giac-3.js |
| endsWithValue | 8024 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8036 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8042 | 4 | — | 0120-giac-3.js |
| insertResult | 8047 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8085 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8094 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8096 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8102 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8103 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8111 | 1 | — | 0120-giac-3.js |
| renderHistory | 8119 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8158 | 4 | — | 0120-giac-3.js |
| drawOlder | 8162 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8177 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8181 | 12 | — | 0120-giac-3.js |
| historyItem | 8194 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8257 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8283 | 16 | — | 0120-giac-3.js |
| oneItems | 8305 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8306 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8307 | 11 | — | 0120-giac-3.js |
| oneLines | 8318 | 14 | — | 0120-giac-3.js |
| edgeFade | 8334 | 6 | — | 0120-giac-3.js |
| fadeSel | 8344 | 1 | — | 0120-giac-3.js |
| fadesIn | 8345 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8358 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8367 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8393 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8444 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8445 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8453 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8487 | 92 | — | 0120-giac-3.js |
| functionOfX | 8582 | 8 | — | 0120-giac-3.js |
| outerParens | 8591 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8610 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8669 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8679 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8689 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8702 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8706 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8718 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8731 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8734 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8754 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8760 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8761 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8768 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8797 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8798 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8802 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8822 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8937 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8984 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9173 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9238 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9270 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9291 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10403 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10415 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10438 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10441 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10447 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10448 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10465 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10469 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10470 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10482 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10493 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10555 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10594 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10723 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10765 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10772 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10773 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10786 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10787 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10788 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10794 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10820 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10828 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10894 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10936 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10945 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10954 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10963 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10973 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10987 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11003 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11008 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11020 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11021 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11023 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11026 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11033 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 11045 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11046 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11048 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 11057 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11072 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11083 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11084 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11101 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11117 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11132 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11146 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11147 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11149 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11196 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11214 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11222 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11243 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11244 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11255 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11268 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11302 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11316 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11470 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11479 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11497 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11506 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11527 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11533 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11554 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11560 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11570 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11585 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11617 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11622 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11661 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11690 | 17 | — | 0150-a-line-of-the.js |
| panel | 11709 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11754 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11823 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11831 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11852 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11857 | 14 | — | 0160-examples.js |
| runStarter | 11871 | 6 | nextOpts | 0160-examples.js |
| useExample | 12021 | 5 | — | 0160-examples.js |
| openExamples | 12026 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12060 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12095 | 7 | — | 0170-catalogs.js |
| catName | 12139 | 1 | — | 0170-catalogs.js |
| openCatalog | 12258 | 73 | — | 0170-catalogs.js |
| catalogRow | 12331 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12365 | 11 | — | 0170-catalogs.js |
| useItem | 12376 | 5 | — | 0170-catalogs.js |
| unitText | 12418 | 5 | — | 0170-catalogs.js |
| loadSugData | 12423 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12430 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12458 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12474 | 15 | — | 0170-catalogs.js |
| unitsIn | 12491 | 14 | — | 0170-catalogs.js |
| unitNote | 12505 | 1 | — | 0170-catalogs.js |
| conversionChips | 12521 | 13 | — | 0170-catalogs.js |
| nameChips | 12536 | 40 | — | 0170-catalogs.js |
| unitCategory | 12577 | 4 | — | 0170-catalogs.js |
| showSuggest | 12581 | 11 | — | 0170-catalogs.js |
| applySuggest | 12593 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12614 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12656 | 62 | — | 0170-catalogs.js |
| argContext | 12723 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12741 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12777 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12805 | 1 | — | 0180-plot.js |
| topParts | 12807 | 12 | — | 0180-plot.js |
| topEquals | 12820 | 9 | — | 0180-plot.js |
| lineItems | 12832 | 28 | — | 0180-plot.js |
| equal2dKey | 12864 | 1 | — | 0180-plot.js |
| equal2dFor | 12865 | 9 | — | 0180-plot.js |
| plotItems | 12874 | 7 | — | 0180-plot.js |
| itemDefines | 12884 | 1 | — | 0180-plot.js |
| boxKind | 12898 | 1 | — | 0180-plot.js |
| tRange | 12900 | 1 | — | 0180-plot.js |
| sampleCurve | 12902 | 27 | — | 0180-plot.js |
| marchCells | 12931 | 48 | — | 0180-plot.js |
| gridAxis | 12979 | 1 | — | 0180-plot.js |
| computeImplicit | 12981 | 50 | — | 0180-plot.js |
| implicitWindow | 13032 | 8 | — | 0180-plot.js |
| shownExpr | 13043 | 1 | — | 0180-plot.js |
| setItems | 13044 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13085 | 1 | — | 0190-sliders.js |
| sliderLetters | 13087 | 13 | — | 0190-sliders.js |
| withSliders | 13101 | 4 | — | 0190-sliders.js |
| sliderOf | 13108 | 9 | — | 0190-sliders.js |
| sliderSet | 13117 | 5 | — | 0190-sliders.js |
| sliderValues | 13122 | 5 | — | 0190-sliders.js |
| sliderShown | 13127 | 1 | — | 0190-sliders.js |
| sliderBox | 13130 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13256 | 22 | — | 0190-sliders.js |
| sliderGif | 13280 | 39 | — | 0190-sliders.js |
| frameWithBand | 13320 | 12 | — | 0190-sliders.js |
| closedCurve | 13334 | 6 | — | 0190-sliders.js |
| selfCrossings | 13346 | 35 | — | 0190-sliders.js |
| crossesItself | 13381 | 38 | — | 0190-sliders.js |
| overlapShare | 13422 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13458 | 1 | — | 0190-sliders.js |
| curveValue | 13459 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13475 | 23 | — | 0190-sliders.js |
| computeCurves | 13498 | 12 | — | 0190-sliders.js |
| curvesBox | 13511 | 8 | — | 0190-sliders.js |
| drawCurves | 13519 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13539 | 10 | — | 0190-sliders.js |
| openPlot | 13549 | 204 | — | 0190-sliders.js |
| openPlotWith | 13761 | 30 | — | 0190-sliders.js |
| askEngine | 13797 | 4 | — | 0190-sliders.js |
| numValue | 13805 | 5 | — | 0190-sliders.js |
| exactText | 13811 | 4 | — | 0190-sliders.js |
| withoutC | 13818 | 8 | — | 0190-sliders.js |
| applyPending | 13827 | 45 | — | 0190-sliders.js |
| compute | 13872 | 98 | — | 0190-sliders.js |
| autoView | 13970 | 50 | — | 0190-sliders.js |
| ctlRoom | 14021 | 4 | — | 0190-sliders.js |
| withoutRoom | 14026 | 5 | — | 0190-sliders.js |
| gifRoom | 14032 | 5 | — | 0190-sliders.js |
| niceStep | 14037 | 6 | — | 0190-sliders.js |
| engineNum | 14044 | 3 | — | 0190-sliders.js |
| fmt | 14048 | 7 | — | 0190-sliders.js |
| gridValues | 14057 | 8 | — | 0190-sliders.js |
| viewOk | 14066 | 4 | — | 0190-sliders.js |
| draw | 14070 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14181 | 27 | — | 0190-sliders.js |
| shortValue | 14210 | 10 | — | 0190-sliders.js |
| zoom | 14220 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14251 | 134 | — | 0190-sliders.js |
| showPoint | 14385 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14411 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14459 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14460 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14465 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14481 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14485 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14486 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14501 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14530 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14540 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14561 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14613 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14617 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14618 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14620 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14624 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14635 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14646 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14657 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14682 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14697 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14718 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14725 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14732 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14751 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14769 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14771 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14784 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14811 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14813 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14818 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14831 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14839 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14841 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14860 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14883 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14889 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14897 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14916 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14947 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14959 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14972 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14974 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14979 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14985 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14986 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14988 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14989 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14996 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 15014 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 15041 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15109 | 62 | — | 0230-area.js |
| syncAreaBox | 15172 | 8 | — | 0230-area.js |
| setAreaOpen | 15182 | 11 | — | 0230-area.js |
| revToggled | 15195 | 11 | — | 0230-area.js |
| revFailed | 15214 | 6 | — | 0230-area.js |
| revLit | 15220 | 1 | — | 0230-area.js |
| revTo3d | 15221 | 25 | — | 0230-area.js |
| revHint | 15248 | 13 | — | 0230-area.js |
| revReady | 15263 | 7 | — | 0230-area.js |
| buildShapes | 15274 | 27 | — | 0230-area.js |
| buildShapes2d | 15301 | 1 | — | 0230-area.js |
| drawShape2d | 15304 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15315 | 23 | — | 0230-area.js |
| areaG | 15338 | 1 | — | 0230-area.js |
| areaTyped | 15342 | 1 | — | 0230-area.js |
| areaPairChanged | 15343 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15415 | 16 | — | 0230-area.js |
| findCrossings | 15435 | 34 | — | 0230-area.js |
| crossingsOver | 15472 | 12 | — | 0230-area.js |
| niceNumber | 15486 | 14 | — | 0230-area.js |
| short | 15500 | 1 | — | 0230-area.js |
| numberPart | 15502 | 4 | — | 0230-area.js |
| splitRoots | 15507 | 8 | — | 0230-area.js |
| computeArea | 15518 | 11 | — | 0230-area.js |
| areaKey | 15530 | 4 | — | 0230-area.js |
| showAreaMode | 15534 | 7 | — | 0230-area.js |
| setAreaMode | 15541 | 11 | — | 0230-area.js |
| revealArea | 15553 | 9 | — | 0230-area.js |
| computeAreaOnly | 15563 | 75 | — | 0230-area.js |
| seriesY | 15640 | 11 | — | 0230-area.js |
| drawArea | 15651 | 88 | — | 0230-area.js |
| fmtK | 15740 | 5 | — | 0230-area.js |
| revState | 15746 | 4 | — | 0230-area.js |
| revUndoable | 15750 | 12 | — | 0230-area.js |
| revRestore | 15762 | 7 | — | 0230-area.js |
| revOpen | 15770 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15789 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15790 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15792 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15797 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15809 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15812 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15826 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15860 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15867 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15875 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15895 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15905 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15909 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15964 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15966 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16104 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16131 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16212 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16356 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16388 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16401 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16417 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16418 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16420 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16432 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16445 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16452 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16456 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16467 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16673 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16690 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16856 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16874 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16877 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16901 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16921 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16928 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16953 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16966 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17032 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17146 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17181 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17194 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17224 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17246 | 1 | — | 0260-volume.js |
| shapeTo3d | 17248 | 7 | — | 0260-volume.js |
| buildVolume3d | 17255 | 143 | — | 0260-volume.js |
| volumeAuto | 17400 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17412 | 6 | — | 0260-volume.js |
| drawSphere | 17420 | 25 | — | 0260-volume.js |
| clearVolume | 17446 | 8 | — | 0260-volume.js |
| setVolumeShade | 17456 | 15 | — | 0260-volume.js |
| solidNow | 17479 | 7 | — | 0260-volume.js |
| showSolidValues | 17486 | 17 | — | 0260-volume.js |
| solidRefresh | 17504 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17509 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17516 | 30 | — | 0260-volume.js |
| volumeSetup | 17547 | 10 | — | 0260-volume.js |
| realRegion | 17567 | 10 | — | 0260-volume.js |
| findRealRegion | 17577 | 58 | — | 0260-volume.js |
| signChanges | 17636 | 9 | — | 0260-volume.js |
| polar | 17645 | 1 | — | 0260-volume.js |
| regionExpr | 17648 | 6 | — | 0260-volume.js |
| regionNumeric | 17656 | 10 | — | 0260-volume.js |
| regionDigits | 17667 | 1 | — | 0260-volume.js |
| regionExact | 17673 | 1 | — | 0260-volume.js |
| regionIntegral | 17676 | 9 | — | 0260-volume.js |
| aboutValue | 17686 | 1 | — | 0260-volume.js |
| computeVolume | 17689 | 32 | — | 0260-volume.js |
| encOffer | 17724 | 9 | — | 0260-volume.js |
| computeSurface | 17735 | 64 | — | 0260-volume.js |
| encD | 17822 | 1 | — | 0260-volume.js |
| encGrid | 17824 | 5 | — | 0260-volume.js |
| encParts | 17830 | 22 | — | 0260-volume.js |
| encEdge | 17854 | 14 | — | 0260-volume.js |
| nearSimples | 17869 | 12 | — | 0260-volume.js |
| nearSimple | 17881 | 1 | — | 0260-volume.js |
| shiftSq | 17883 | 1 | — | 0260-volume.js |
| encValues | 17885 | 1 | — | 0260-volume.js |
| encRound | 17887 | 39 | — | 0260-volume.js |
| encRect | 17928 | 33 | — | 0260-volume.js |
| encSum | 17963 | 28 | — | 0260-volume.js |
| encNumeric | 17993 | 6 | — | 0260-volume.js |
| encText | 18000 | 12 | — | 0260-volume.js |
| encExpr | 18014 | 13 | — | 0260-volume.js |
| encIntegral | 18029 | 20 | — | 0260-volume.js |
| encRegion | 18052 | 34 | — | 0260-volume.js |
| computeEnclosed | 18087 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18177 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18178 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18191 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18203 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18224 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18226 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18325 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18397 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18414 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18414 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18416 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18423 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18438 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18446 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18452 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18486 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18496 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18508 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18592 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18598 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18607 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18680 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18682 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18691 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18716 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18747 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18813 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18833 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18846 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18857 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18858 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18864 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18914 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18915 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18921 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18945 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18954 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18985 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18992 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18995 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19002 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19020 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19024 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19048 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19055 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19060 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19061 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19245 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19258 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19308 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19316 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19332 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19366 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19384 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19385 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19392 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19398 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19410 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19415 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19430 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19449 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19470 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19520 | 10 | — | 0290-3d-plot-1.js |
| labText | 19531 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19534 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19535 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19546 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19561 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19566 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19585 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19600 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19629 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19631 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19633 | 1 | — | 0290-3d-plot-1.js |
| digits | 19635 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19645 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19649 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19656 | 29 | — | 0290-3d-plot-1.js |
| digText | 19686 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19695 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19697 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19699 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19703 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19715 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19795 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19804 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19820 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19827 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20000 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20027 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20056 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20077 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20089 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20102 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20115 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20175 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20178 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20207 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20285 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20316 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20358 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20404 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20411 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20417 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20426 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20431 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20437 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20438 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20439 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20443 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20444 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20445 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20453 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20505 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20529 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20586 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20616 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20647 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20671 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20678 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20733 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20740 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20951 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20970 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21013 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21016 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21017 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21019 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21023 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21029 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21144 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21193 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21213 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21348 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21361 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21418 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21539 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21704 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21747 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21947 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21968 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21970 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21981 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22000 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22031 | 1 | — | 0310-3d-plot-3.js |
| pp | 22033 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22036 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22043 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22053 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22060 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22098 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22138 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22146 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22153 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22183 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22185 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22192 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22209 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22223 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22298 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22413 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22483 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22512 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22565 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22590 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22649 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22661 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22913 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22917 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23700 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23713 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23734 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23765 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23985 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23986 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23988 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23997 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23998 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24000 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24003 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24004 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24010 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24021 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24022 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24035 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24068 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24082 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24102 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24125 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24149 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24170 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24185 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24205 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24231 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24241 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24264 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24277 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24303 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24833 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24839 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24841 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24860 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24918 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24922 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24928 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24936 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24948 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25151 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25154 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25157 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25158 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25159 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25185 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25192 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25204 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25213 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25233 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25256 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25262 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25266 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25285 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25323 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25367 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25401 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25403 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25404 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25410 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25412 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25424 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25437 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25449 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25460 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25479 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25492 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25514 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25521 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25533 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25538 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25583 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25611 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25626 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25663 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25731 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25944 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25969 | 14 | — | 0380-user-definitions.js |
| noteNames | 25984 | 10 | — | 0380-user-definitions.js |
| defineAgain | 26000 | 26 | — | 0380-user-definitions.js |
| renameDef | 26030 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 26039 | 1 | — | 0380-user-definitions.js |
| openDefs | 26040 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26187 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26195 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26214 | 9 | — | 0390-exchange-rates.js |
| openRates | 26223 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26257 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26267 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26268 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26277 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26288 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26298 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26342 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26363 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26375 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26388 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26401 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26402 | 28 | — | 0400-history-search-selection.js |
| selKey | 26435 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26436 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26460 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26485 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26493 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26521 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26529 | 12 | — | 0400-history-search-selection.js |
| selMore | 26541 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26614 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26619 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26631 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26632 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26648 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26657 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26682 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26707 | 12 | — | 0410-memory-keys.js |
| showMemory | 26719 | 6 | — | 0410-memory-keys.js |
| memOp | 26731 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26748 | 3 | — | 0410-memory-keys.js |
| memAdd | 26751 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26801 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26818 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26828 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26834 | 5 | — | 0420-what-is-new.js |
| closeNews | 26841 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26842 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26887 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26910 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26911 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26914 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26925 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26927 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26956 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26966 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26971 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26980 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27030 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27032 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27048 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27057 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27066 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27084 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27106 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27124 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27133 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27150 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27153 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27159 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27168 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27178 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27189 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27213 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27234 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27235 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27249 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27255 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27261 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27276 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27380 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27387 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27415 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27421 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27430 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27437 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27446 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27451 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27456 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27457 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27458 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27467 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27472 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27483 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27490 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27514 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27517 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27534 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27565 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27572 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27575 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27578 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27582 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27593 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27612 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27831 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27849 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27851 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27859 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27862 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27871 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27878 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27885 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27913 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27914 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27918 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27930 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27944 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28006 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28039 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28128 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28141 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28174 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28237 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28239 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28275 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28282 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28284 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28285 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28287 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28287 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28288 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28290 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28292 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28293 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28296 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28300 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28300 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28302 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28303 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28304 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28306 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28308 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28321 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28327 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28330 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28331 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28335 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28396 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28406 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28416 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28519 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28594 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28644 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28717 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28757 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28762 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28768 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28826 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28833 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28835 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28855 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28856 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28857 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28859 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28862 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28863 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28909 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28924 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28928 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28934 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28940 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28986 | 1 | — | 0450-conversion.js |
| fuelFrom | 28987 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28990 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29009 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29011 | 5 | — | 0460-statistics-1.js |
| statNum | 29017 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29032 | 5 | — | 0460-statistics-1.js |
| statVal | 29041 | 4 | — | 0460-statistics-1.js |
| statPlain | 29053 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29064 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29076 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29088 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29101 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29108 | 4 | — | 0460-statistics-1.js |
| statMedian | 29118 | 1 | — | 0460-statistics-1.js |
| statSum | 29122 | 5 | — | 0460-statistics-1.js |
| statOne | 29128 | 17 | — | 0460-statistics-1.js |
| allSame | 29148 | 1 | — | 0460-statistics-1.js |
| statLine | 29151 | 17 | — | 0460-statistics-1.js |
| statR2 | 29170 | 10 | — | 0460-statistics-1.js |
| statModels | 29181 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29300 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29310 | 14 | — | 0460-statistics-1.js |
| slipKey | 29352 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29354 | 155 | — | 0460-statistics-1.js |
| importDecode | 29524 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29541 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29562 | 7 | — | 0460-statistics-1.js |
| importParse | 29570 | 33 | — | 0460-statistics-1.js |
| importFailText | 29603 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29614 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29629 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29704 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29728 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29734 | 2 | — | 0460-statistics-1.js |
| noteWord | 29738 | 1 | — | 0460-statistics-1.js |
| noteUses | 29740 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29754 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30430 | 9 | — | 0460-statistics-1.js |
| DISTS | 30440 | 7 | — | 0460-statistics-1.js |
| distCheck | 30449 | 7 | — | 0460-statistics-1.js |
| distPdf | 30457 | 14 | — | 0460-statistics-1.js |
| distMoments | 30492 | 7 | — | 0470-statistics-2.js |
| distRange | 30499 | 8 | — | 0470-statistics-2.js |
| distExpr | 30513 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30530 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30573 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30601 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30617 | 8 | — | 0470-statistics-2.js |
| tickNum | 30625 | 1 | — | 0470-statistics-2.js |
| binStep | 30629 | 10 | — | 0470-statistics-2.js |
| statPoly | 30640 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30661 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30663 | 1 | — | 0470-statistics-2.js |
| statsNow | 30669 | 1 | — | 0470-statistics-2.js |
| statsWith | 30676 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30688 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30711 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30725 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31463 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31848 | 1 | — | 0480-tools-1.js |
| toolMatches | 31849 | 6 | — | 0480-tools-1.js |
| toolTexts | 31860 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31873 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31882 | 4 | — | 0480-tools-1.js |
| toolMoment | 31891 | 1 | — | 0480-tools-1.js |
| toolCopy | 31892 | 1 | — | 0480-tools-1.js |
| toolKeep | 31893 | 1 | — | 0480-tools-1.js |
| toolMemo | 31895 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31896 | 1 | — | 0480-tools-1.js |
| itApi | 31897 | 8 | — | 0480-tools-1.js |
| loadCAD | 31906 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31912 | 4 | — | 0480-tools-1.js |
| cadApi | 31916 | 12 | — | 0480-tools-1.js |
| openCAD | 31928 | 4 | — | 0480-tools-1.js |
| pickCad | 31934 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31959 | 8 | — | 0480-tools-1.js |
| cadArrived | 31967 | 26 | — | 0480-tools-1.js |
| loadAR | 31994 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31997 | 4 | — | 0480-tools-1.js |
| arApi | 32003 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32010 | 3 | — | 0480-tools-1.js |
| loadTech | 32016 | 4 | — | 0480-tools-1.js |
| jsonOf | 32020 | 1 | — | 0480-tools-1.js |
| techApi | 32021 | 23 | — | 0480-tools-1.js |
| openTech | 32044 | 3 | — | 0480-tools-1.js |
| addToolLine | 32049 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32063 | 1 | — | 0480-tools-1.js |
| itKindOf | 32068 | 15 | — | 0480-tools-1.js |
| itWork | 32083 | 4 | — | 0480-tools-1.js |
| itPreview | 32088 | 8 | — | 0480-tools-1.js |
| itCommit | 32097 | 8 | — | 0480-tools-1.js |
| updateItBand | 32108 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32124 | 3 | — | 0480-tools-1.js |
| useTool | 32127 | 11 | — | 0480-tools-1.js |
| toolRow | 32138 | 5 | — | 0480-tools-1.js |
| openTools | 32143 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32209 | 2 | — | 0480-tools-1.js |
| PV | 32212 | 23 | — | 0480-tools-1.js |
| PHYS | 32237 | 144 | — | 0480-tools-1.js |
| sigDigits | 32382 | 8 | — | 0480-tools-1.js |
| sigRound | 32392 | 13 | — | 0480-tools-1.js |
| unitShow | 32406 | 1 | — | 0480-tools-1.js |
| supNum | 32407 | 1 | — | 0480-tools-1.js |
| unitDim | 32410 | 8 | — | 0480-tools-1.js |
| physValue | 32420 | 14 | — | 0480-tools-1.js |
| physParse | 32435 | 6 | — | 0480-tools-1.js |
| physSolve | 32442 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32483 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32684 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32685 | 1 | — | 0480-tools-1.js |
| prRng | 32688 | 5 | — | 0480-tools-1.js |
| prGcd | 32693 | 1 | — | 0480-tools-1.js |
| prQ | 32694 | 1 | — | 0480-tools-1.js |
| prQtext | 32695 | 1 | — | 0480-tools-1.js |
| prPoly | 32698 | 9 | — | 0480-tools-1.js |
| prMake | 32708 | 75 | — | 0480-tools-1.js |
| prSteps | 32784 | 1 | — | 0480-tools-1.js |
| prAsk | 32785 | 6 | — | 0480-tools-1.js |
| prAnswer | 32792 | 8 | — | 0480-tools-1.js |
| prParts | 32801 | 7 | — | 0480-tools-1.js |
| prJudge | 32809 | 23 | — | 0480-tools-1.js |
| prHint | 32833 | 11 | — | 0480-tools-1.js |
| prRedo | 32844 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32845 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32846 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32850 | 2 | — | 0480-tools-1.js |
| prIsIT | 32852 | 1 | — | 0480-tools-1.js |
| prSub | 32853 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32854 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32855 | 76 | — | 0480-tools-1.js |
| prAskIT | 32931 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32957 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32969 | 18 | — | 0480-tools-1.js |
| prHintIT | 32988 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33016 | 32 | — | 0480-tools-1.js |
| itGoName | 33164 | 6 | — | 0490-tools-2.js |
| itGo | 33170 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33175 | 23 | — | 0490-tools-2.js |
| openITIndex | 33198 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33212 | 13 | — | 0490-tools-2.js |
| prPrint | 33225 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33235 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33345 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33429 | 1 | — | 0490-tools-2.js |
| cardOf | 33438 | 1 | — | 0490-tools-2.js |
| levelName | 33439 | 1 | — | 0490-tools-2.js |
| openLearn | 33440 | 30 | — | 0490-tools-2.js |
| cardGraph | 33471 | 34 | — | 0490-tools-2.js |
| cardExample | 33509 | 18 | — | 0490-tools-2.js |
| cardSection | 33527 | 1 | — | 0490-tools-2.js |
| symLearned | 33544 | 1 | — | 0490-tools-2.js |
| symDictInto | 33545 | 26 | — | 0490-tools-2.js |
| symExample | 33575 | 7 | — | 0490-tools-2.js |
| symSlider | 33583 | 25 | — | 0490-tools-2.js |
| openSymCard | 33609 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33636 | 33 | — | 0490-tools-2.js |
| openCard | 33670 | 34 | — | 0490-tools-2.js |
| autoArgs | 33705 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33715 | 27 | — | 0490-tools-2.js |
| keyWhere | 33746 | 8 | — | 0490-tools-2.js |
| howShown | 33754 | 1 | — | 0490-tools-2.js |
| howGo | 33755 | 1 | — | 0490-tools-2.js |
| howRow | 33756 | 9 | — | 0490-tools-2.js |
| cardForLine | 33766 | 24 | — | 0490-tools-2.js |
| cardKeys | 33791 | 1 | — | 0490-tools-2.js |
| cardHow | 33796 | 7 | — | 0490-tools-2.js |
| lsE | 33804 | 1 | — | 0490-tools-2.js |
| lsS | 33805 | 1 | — | 0490-tools-2.js |
| lessonFill | 33816 | 10 | — | 0490-tools-2.js |
| prHow | 33827 | 1 | — | 0490-tools-2.js |
| unitSheet | 33830 | 10 | — | 0490-tools-2.js |
| newestLine | 33843 | 1 | — | 0490-tools-2.js |
| openToolId | 33844 | 1 | — | 0490-tools-2.js |
| open3dTry | 33845 | 7 | — | 0490-tools-2.js |
| needLine | 33852 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33853 | 36 | — | 0490-tools-2.js |
| openAppCard | 33889 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33908 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33913 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33921 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33933 | 8 | — | 0500-lists.js |
| openLists | 33941 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33951 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34017 | 2 | — | 0510-result-actions.js |
| copyActs | 34019 | 1 | — | 0510-result-actions.js |
| valueSheet | 34020 | 6 | — | 0510-result-actions.js |
| resultSheet | 34034 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34047 | 7 | — | 0510-result-actions.js |
| keepResult | 34061 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34234 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34439 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34476 | 11 | — | 0520-settings.js |
| fitBar | 34493 | 8 | — | 0520-settings.js |
| fitEntry | 34511 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34527 | 10 | — | 0520-settings.js |
| precisionSheet | 34538 | 14 | — | 0520-settings.js |
| cycle | 34552 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34578 | 5 | — | 0530-about.js |
| shareApp | 34584 | 6 | — | 0530-about.js |
| sendFeedback | 34592 | 9 | — | 0530-about.js |
| openAbout | 34601 | 51 | — | 0530-about.js |
| loadLicenses | 34653 | 10 | — | 0530-about.js |
| openLicenses | 34663 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34693 | 1 | — | 0540-pro.js |
| proPrompt | 34699 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34736 | 5 | — | 0540-pro.js |
| openTerms | 34744 | 1 | — | 0540-pro.js |
| cautionLine | 34750 | 4 | — | 0540-pro.js |
| joinSentences | 34755 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34760 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34772 | 1 | — | 0540-pro.js |
| PRO_LINE | 34774 | 24 | — | 0540-pro.js |
| PRO_INFO | 34799 | 32 | — | 0540-pro.js |
| proFeatures | 34835 | 7 | — | 0540-pro.js |
| proIco | 34865 | 6 | — | 0540-pro.js |
| freeFeatures | 34872 | 6 | — | 0540-pro.js |
| openPro | 34878 | 7 | — | 0540-pro.js |
| proStrip | 34889 | 18 | — | 0540-pro.js |
| fillPro | 34907 | 78 | — | 0540-pro.js |
| buyPro | 34985 | 4 | — | 0540-pro.js |
| restorePro | 34989 | 5 | — | 0540-pro.js |
| proChanged | 34995 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35011 | 30 | — | 0550-export.js |
| plainNumber | 35046 | 4 | — | 0550-export.js |
| clearHistImport | 35058 | 4 | histImport | 0550-export.js |
| importHistory | 35062 | 6 | histImport | 0550-export.js |
| csvContext | 35083 | 6 | — | 0550-export.js |
| readContext | 35089 | 13 | — | 0550-export.js |
| mapSnapshot | 35102 | 1 | — | 0550-export.js |
| fitFormOk | 35107 | 1 | — | 0550-export.js |
| histArith | 35113 | 28 | — | 0550-export.js |
| histValueOk | 35141 | 1 | — | 0550-export.js |
| histDec | 35149 | 1 | — | 0550-export.js |
| histKindCell | 35157 | 1 | — | 0550-export.js |
| histValueCell | 35164 | 1 | — | 0550-export.js |
| histSolFits | 35167 | 9 | — | 0550-export.js |
| histValueFits | 35179 | 21 | — | 0550-export.js |
| histToolFromFile | 35204 | 15 | — | 0550-export.js |
| histKeyExpr | 35220 | 1 | — | 0550-export.js |
| histFromComma | 35222 | 7 | — | 0550-export.js |
| histFromFile | 35233 | 6 | — | 0550-export.js |
| histExprFromFile | 35242 | 4 | — | 0550-export.js |
| histMinute | 35248 | 1 | — | 0550-export.js |
| histFileSame | 35261 | 23 | — | 0550-export.js |
| histAnswerKey | 35287 | 6 | — | 0550-export.js |
| histSameLine | 35296 | 2 | — | 0550-export.js |
| renumberRead | 35302 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35317 | 6 | — | 0550-export.js |
| parseHistoryFile | 35324 | 91 | — | 0550-export.js |
| histCsvKey | 35440 | 1 | — | 0550-export.js |
| readHistoryFile | 35449 | 85 | histPinned | 0550-export.js |
| historyFileText | 35538 | 1 | — | 0550-export.js |
| exportHistory | 35541 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35572 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35577 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35585 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35595 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35601 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35610 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35628 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35658 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35681 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35688 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35723 | 7 | — | 0570-back-pause.js |
| resetKeys | 35734 | 5 | — | 0570-back-pause.js |
| resetSheet | 35739 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35764 | 12 | — | 0570-back-pause.js |
| undoReady | 35778 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35782 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35784 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35787 | 7 | — | 0570-back-pause.js |
| resetAll | 35794 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35824 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35833 | 23 | — | 0570-back-pause.js |
| defsOf | 35856 | 1 | — | 0570-back-pause.js |
| namesGone | 35858 | 10 | — | 0570-back-pause.js |
| putBackLater | 35871 | 7 | — | 0570-back-pause.js |
| lostSheet | 35880 | 10 | — | 0570-back-pause.js |
| resetUndo | 35890 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35951 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35960 | 4 | — | 0570-back-pause.js |
| plainObj | 35964 | 1 | — | 0570-back-pause.js |
| keptInner | 35966 | 1 | — | 0570-back-pause.js |
| nameOk | 35968 | 1 | — | 0570-back-pause.js |
| textOk | 35969 | 1 | — | 0570-back-pause.js |
| defVarOk | 35970 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35971 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35974 | 2 | — | 0570-back-pause.js |
| backupValue | 35977 | 57 | — | 0570-back-pause.js |
| backupCheck | 36037 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36086 | 4 | — | 0570-back-pause.js |
| utf8Size | 36111 | 10 | — | 0570-back-pause.js |
| megabytes | 36121 | 1 | — | 0570-back-pause.js |
| groupedInt | 36122 | 1 | — | 0570-back-pause.js |
| backupOver | 36124 | 35 | — | 0570-back-pause.js |
| backupData | 36160 | 24 | — | 0570-back-pause.js |
| backupExport | 36184 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36221 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36235 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36253 | 13 | — | 0570-back-pause.js |
| backupArrived | 36267 | 7 | — | 0570-back-pause.js |
| backupSheet | 36275 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36305 | 1 | — | 0570-back-pause.js |
| defineEach | 36307 | 12 | — | 0570-back-pause.js |
| backupApply | 36319 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36370 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36371 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36404 | 3 | — | 0580-boot.js |
| activeSkin | 36407 | 1 | — | 0580-boot.js |
| skinFace | 36409 | 6 | — | 0580-boot.js |
| openSettingAt | 36416 | 8 | — | 0580-boot.js |
| openThemes | 36425 | 5 | — | 0580-boot.js |
| closeSkinTip | 36435 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36436 | 21 | skinTip | 0580-boot.js |
| tellBars | 36460 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36470 | 7 | — | 0580-boot.js |
| addKeyHint | 36478 | 4 | — | 0580-boot.js |
| syncKeyHints | 36482 | 6 | — | 0580-boot.js |
| fitKeyHints | 36490 | 13 | — | 0580-boot.js |
| applyTheme | 36504 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36535 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36559 | 20 | — | 0580-boot.js |
| chooseLanguage | 36582 | 5 | — | 0580-boot.js |
| langAutoLabel | 36588 | 5 | — | 0580-boot.js |
| langAutoNote | 36593 | 1 | — | 0580-boot.js |
| setLanguage | 36594 | 25 | — | 0580-boot.js |
| boot | 36643 | 28 | — | 0580-boot.js |
| startupMark | 36676 | 8 | — | 0580-boot.js |
| startEngine | 36684 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
