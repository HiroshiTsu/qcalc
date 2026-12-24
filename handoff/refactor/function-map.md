# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,367、ページの関数の一番上の関数 1,669、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23324 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31244 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30275 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24715 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5329 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23068 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26153 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 28143 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34811 | 208 | settings | 0520-settings.js |
| buildConverter | 32000 | 207 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openPlot | 13873 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16793 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25367 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22153 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9196 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33055 | 187 | tools | 0480-tools-1.js |
| build3d | 19464 | 184 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21146 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20231 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17016 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21945 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11577 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29875 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26506 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32806 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16536 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17579 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4802 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16288 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14568 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11745 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1798 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2796 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28377 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10935 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1805 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2297 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2533 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26678 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8315 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2761 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26806 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30148 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1802 | 53 | 2 | keepLine, releaseKept |
| histSel | 1780 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1807 | 7 | 2 | liveCell, liveCellOff |
| page | 2089 | 7 | 2 | setPage, settingsChanged |
| sugData | 12696 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1782 | 5 | 2 | memAdd, memOp |
| backupTip | 36994 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1780 | 4 | 2 | closeNews, showNews |
| fromBand | 1808 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5293 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5293 | 3 | 2 | commit, commitWork |
| skinTip | 37059 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1780 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1807 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1878 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1806 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5293 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12130 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12696 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35699 | 1 | 2 | clearHistImport, importHistory |
| S | 858 | 82 | 1 | openSettings |
| NF | 929 | 44 | 1 | applyNumFmt |
| commaMode | 929 | 34 | 1 | applyNumFmt |
| engineReady | 3462 | 11 | 1 | startEngine |
| ansNos | 1660 | 10 | 1 | setAnsNos |
| PRO | 1206 | 6 | 1 | proChanged |
| keysFolded | 2341 | 6 | 1 | foldKeys |
| dualKeys | 2297 | 5 | 1 | applyDualKeys |
| histTouching | 1821 | 4 | 1 | histTouchEnd |
| rpnKeys | 2252 | 4 | 1 | buildKeypad |
| digitsSeen | 27581 | 4 | 1 | digitsMark |
| histReveal | 1811 | 3 | 1 | revealHistLine |
| pinch | 1938 | 3 | 1 | bindPinch |
| engineName | 35212 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1806 | 2 | 1 | showPreview |
| progEl | 2469 | 2 | 1 | progBand |
| rpnEl | 2668 | 2 | 1 | rpnPaint |
| previewTimer | 3462 | 2 | 1 | exprChanged |
| busyTimer | 5293 | 2 | 1 | commitWork |
| flashTimer | 5616 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 32 | — | 0020-helpers.js |
| manualGo | 476 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 576 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 787 | 1 | — | 0040-settings.js |
| clampText | 788 | 1 | — | 0040-settings.js |
| textFactor | 789 | 1 | — | 0040-settings.js |
| textScale | 790 | 1 | — | 0040-settings.js |
| histScale | 791 | 1 | — | 0040-settings.js |
| wrapMode | 799 | 1 | — | 0040-settings.js |
| wrapChars | 800 | 1 | — | 0040-settings.js |
| applyWrap | 801 | 5 | — | 0040-settings.js |
| applyTextSize | 810 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 826 | 5 | refitT | 0040-settings.js |
| setTextFactor | 833 | 8 | — | 0040-settings.js |
| saveSettings | 891 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 911 | 4 | — | 0050-number-format.js |
| localeFormat | 918 | 11 | — | 0050-number-format.js |
| groupLike | 936 | 14 | — | 0050-number-format.js |
| applyNumFmt | 951 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 983 | 14 | — | 0050-number-format.js |
| isDigit | 997 | 1 | — | 0050-number-format.js |
| ungroupDots | 1003 | 5 | — | 0050-number-format.js |
| unApart | 1011 | 1 | — | 0050-number-format.js |
| toInternal | 1012 | 12 | — | 0050-number-format.js |
| basedPoint | 1025 | 1 | — | 0050-number-format.js |
| toDisplay | 1030 | 1 | — | 0050-number-format.js |
| answerDisplay | 1032 | 1 | — | 0050-number-format.js |
| withSigns | 1033 | 7 | — | 0050-number-format.js |
| displayed | 1040 | 8 | — | 0050-number-format.js |
| mathSource | 1065 | 13 | — | 0050-number-format.js |
| commaMath | 1079 | 17 | — | 0050-number-format.js |
| decSign | 1097 | 1 | — | 0050-number-format.js |
| digitSpaces | 1109 | 27 | — | 0050-number-format.js |
| groupedRun | 1139 | 11 | — | 0050-number-format.js |
| barsProblem | 1153 | 5 | — | 0050-number-format.js |
| formatProblem | 1159 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1207 | 8 | — | 0060-pro.js |
| proOffered | 1215 | 1 | — | 0060-pro.js |
| hasPro | 1216 | 1 | — | 0060-pro.js |
| proGate | 1287 | 6 | — | 0060-pro.js |
| maxPrecision | 1293 | 1 | — | 0060-pro.js |
| try3dLeft | 1303 | 4 | — | 0060-pro.js |
| can3d | 1307 | 1 | — | 0060-pro.js |
| may3d | 1309 | 1 | — | 0060-pro.js |
| open3dOk | 1311 | 6 | — | 0060-pro.js |
| startTry3d | 1317 | 6 | — | 0060-pro.js |
| endTry3d | 1324 | 7 | — | 0060-pro.js |
| showTry3d | 1331 | 1 | — | 0060-pro.js |
| trycadLeft | 1336 | 1 | — | 0060-pro.js |
| trycadMark | 1340 | 1 | — | 0060-pro.js |
| trycadWasOn | 1341 | 1 | — | 0060-pro.js |
| cadOk | 1342 | 12 | — | 0060-pro.js |
| endTrycad | 1354 | 6 | — | 0060-pro.js |
| left3d | 1362 | 6 | — | 0060-pro.js |
| reviewApi | 1392 | 4 | — | 0060-pro.js |
| reviewRec | 1396 | 1 | — | 0060-pro.js |
| installTime | 1404 | 6 | — | 0060-pro.js |
| reviewWhy | 1411 | 22 | — | 0060-pro.js |
| reviewMoment | 1434 | 6 | — | 0060-pro.js |
| askReview | 1440 | 6 | — | 0060-pro.js |
| reviewNote | 1446 | 1 | — | 0060-pro.js |
| noteUse | 1452 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1457 | 9 | — | 0060-pro.js |
| reviewDone | 1467 | 7 | — | 0060-pro.js |
| decimalsOnly | 1481 | 1 | — | 0060-pro.js |
| optsFor | 1482 | 4 | — | 0060-pro.js |
| addNotes | 1489 | 4 | — | 0060-pro.js |
| exactBeside | 1496 | 4 | — | 0060-pro.js |
| plainerForms | 1500 | 17 | — | 0060-pro.js |
| engineOpts | 1517 | 7 | — | 0060-pro.js |
| timeLimit | 1547 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1565 | 14 | — | 0070-history.js |
| histLineCheck | 1607 | 16 | — | 0070-history.js |
| validAnsNo | 1623 | 1 | — | 0070-history.js |
| histNoOf | 1641 | 1 | — | 0070-history.js |
| numberLines | 1644 | 6 | histNo | 0070-history.js |
| ansSkip | 1659 | 1 | — | 0070-history.js |
| setAnsNos | 1668 | 4 | ansNos | 0070-history.js |
| ansOf | 1674 | 13 | — | 0070-history.js |
| ansFollowHistory | 1689 | 9 | — | 0070-history.js |
| ansOfNow | 1699 | 7 | — | 0070-history.js |
| keepAsAns | 1708 | 15 | — | 0070-history.js |
| ansNowIndex | 1724 | 6 | — | 0070-history.js |
| ansNowAt | 1731 | 6 | — | 0070-history.js |
| toAsk | 1752 | 1 | — | 0070-history.js |
| askUses | 1753 | 16 | — | 0070-history.js |
| saveHistoryNow | 1770 | 1 | — | 0070-history.js |
| trimHistory | 1773 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1832 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1838 | 1 | — | 0080-elements-1.js |
| histUser | 1839 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1840 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1866 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1881 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1892 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1914 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1920 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1939 | 1 | — | 0080-elements-1.js |
| pinchApply | 1942 | 9 | — | 0080-elements-1.js |
| freezeLong | 1955 | 9 | — | 0080-elements-1.js |
| thawLong | 1964 | 1 | — | 0080-elements-1.js |
| bindPinch | 1965 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2075 | 1 | — | 0080-elements-1.js |
| makeKey | 2114 | 45 | — | 0080-elements-1.js |
| bindPress | 2162 | 26 | — | 0080-elements-1.js |
| openVarPop | 2191 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2203 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2209 | 1 | — | 0080-elements-1.js |
| symPage | 2213 | 23 | — | 0080-elements-1.js |
| symFields | 2237 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2253 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2299 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2322 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2323 | 12 | — | 0080-elements-1.js |
| foldKeys | 2342 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2358 | 35 | — | 0080-elements-1.js |
| setPage | 2393 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2406 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2419 | 9 | — | 0080-elements-1.js |
| progOn | 2439 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2440 | 4 | — | 0080-elements-1.js |
| progType | 2445 | 7 | — | 0080-elements-1.js |
| progInt | 2453 | 5 | — | 0080-elements-1.js |
| progParts | 2458 | 11 | — | 0080-elements-1.js |
| progBand | 2470 | 10 | progEl | 0080-elements-1.js |
| progSave | 2480 | 1 | — | 0080-elements-1.js |
| rpnClean | 2496 | 10 | — | 0080-elements-1.js |
| rpnItem | 2507 | 8 | — | 0080-elements-1.js |
| rpnLine | 2516 | 1 | — | 0080-elements-1.js |
| rpnFill | 2518 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2525 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2532 | 1 | — | 0080-elements-1.js |
| rpnSave | 2534 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2535 | 1 | — | 0080-elements-1.js |
| rpnKey | 2539 | 7 | — | 0080-elements-1.js |
| rpnArg | 2549 | 14 | — | 0080-elements-1.js |
| rpnWork | 2566 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2576 | 1 | — | 0080-elements-1.js |
| rpnTake | 2577 | 15 | — | 0080-elements-1.js |
| rpnOp | 2592 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2617 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2628 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2639 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2645 | 7 | — | 0080-elements-1.js |
| rpnShown | 2656 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2669 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2699 | 3 | — | 0080-elements-1.js |
| openProgKeys | 2704 | 6 | — | 0080-elements-1.js |
| progRefresh | 2711 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2716 | 37 | — | 0080-elements-1.js |
| offerUndo | 2762 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2767 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2785 | 8 | — | 0080-elements-1.js |
| tgt | 2797 | 1 | — | 0080-elements-1.js |
| targetChanged | 2798 | 1 | — | 0080-elements-1.js |
| boxSelected | 2800 | 1 | — | 0080-elements-1.js |
| insert | 2801 | 32 | — | 0080-elements-1.js |
| naturalKey | 2838 | 17 | — | 0080-elements-1.js |
| naturalMove | 2857 | 11 | — | 0080-elements-1.js |
| mlOn | 2875 | 1 | — | 0080-elements-1.js |
| mlSetup | 2886 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2915 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2917 | 1 | — | 0080-elements-1.js |
| mlFromField | 2920 | 12 | — | 0080-elements-1.js |
| mlChanged | 2933 | 12 | — | 0080-elements-1.js |
| mlWords | 2946 | 5 | — | 0080-elements-1.js |
| mlTeX | 2956 | 15 | — | 0080-elements-1.js |
| mlInsert | 2972 | 11 | — | 0080-elements-1.js |
| mlAction | 2984 | 9 | — | 0080-elements-1.js |
| action | 2993 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3083 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3201 | 14 | — | 0080-elements-1.js |
| autosize | 3215 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3237 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3244 | 15 | — | 0080-elements-1.js |
| revealX | 3259 | 15 | — | 0080-elements-1.js |
| focusExpr | 3274 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3292 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3334 | 1 | — | 0086-key-modes.js |
| kmParen | 3336 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3342 | 5 | — | 0086-key-modes.js |
| kmBuild | 3347 | 11 | — | 0086-key-modes.js |
| kmTitle | 3358 | 1 | — | 0086-key-modes.js |
| kmChoose | 3359 | 5 | — | 0086-key-modes.js |
| kmSet | 3364 | 4 | — | 0086-key-modes.js |
| kmSync | 3369 | 22 | — | 0086-key-modes.js |
| kmLeave | 3392 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3396 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3415 | 9 | — | 0090-elements-2.js |
| givenExpr | 3431 | 21 | — | 0090-elements-2.js |
| normalizeField | 3452 | 7 | — | 0090-elements-2.js |
| noteField | 3469 | 9 | — | 0090-elements-2.js |
| stepField | 3478 | 13 | — | 0090-elements-2.js |
| syncTyping | 3493 | 1 | — | 0090-elements-2.js |
| exprChanged | 3494 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3515 | 1 | — | 0090-elements-2.js |
| asRead | 3516 | 1 | — | 0090-elements-2.js |
| treeProblem | 3518 | 17 | — | 0090-elements-2.js |
| isOpen | 3536 | 1 | — | 0090-elements-2.js |
| updateMathView | 3541 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3571 | 8 | — | 0090-elements-2.js |
| mathMarks | 3582 | 9 | — | 0090-elements-2.js |
| naturalSource | 3594 | 8 | — | 0090-elements-2.js |
| revealAt | 3602 | 10 | — | 0090-elements-2.js |
| revealIn | 3613 | 5 | — | 0090-elements-2.js |
| inputNotes | 3650 | 75 | — | 0090-elements-2.js |
| withNotes | 3727 | 10 | — | 0090-elements-2.js |
| previewFor | 3739 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3764 | 9 | — | 0090-elements-2.js |
| previewRefs | 3776 | 9 | — | 0090-elements-2.js |
| runPreview | 3785 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3822 | 16 | — | 0090-elements-2.js |
| shownText | 3839 | 6 | — | 0090-elements-2.js |
| displayResult | 3845 | 6 | — | 0090-elements-2.js |
| copyResultText | 3853 | 5 | — | 0090-elements-2.js |
| latexOf | 3861 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3895 | 20 | — | 0090-elements-2.js |
| ungroupText | 3917 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3923 | 4 | — | 0090-elements-2.js |
| resultText | 3927 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3938 | 40 | — | 0090-elements-2.js |
| supText | 3991 | 1 | — | 0090-elements-2.js |
| topApprox | 3993 | 13 | — | 0090-elements-2.js |
| resultLines | 4007 | 7 | — | 0090-elements-2.js |
| hasUnits | 4015 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4021 | 7 | — | 0090-elements-2.js |
| numberNodes | 4031 | 41 | — | 0090-elements-2.js |
| plainInto | 4073 | 14 | — | 0090-elements-2.js |
| groupText | 4093 | 14 | — | 0090-elements-2.js |
| mathWords | 4111 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4175 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4206 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4243 | 7 | — | 0090-elements-2.js |
| showResult | 4250 | 20 | — | 0090-elements-2.js |
| showReply | 4270 | 1 | — | 0090-elements-2.js |
| fitLines | 4273 | 33 | — | 0090-elements-2.js |
| isMathWord | 4309 | 1 | — | 0090-elements-2.js |
| mathResult | 4312 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4523 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4524 | 6 | — | 0090-elements-2.js |
| kindText | 4562 | 7 | — | 0090-elements-2.js |
| localMessage | 4571 | 15 | — | 0090-elements-2.js |
| sayable | 4594 | 1 | — | 0090-elements-2.js |
| POLE | 4595 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4596 | 1 | — | 0090-elements-2.js |
| typedCall | 4598 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4602 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4613 | 1 | — | 0100-giac-1.js |
| casKind | 4617 | 4 | — | 0100-giac-1.js |
| lateReply | 4621 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4623 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4634 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4635 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4645 | 7 | — | 0100-giac-1.js |
| casHint | 4653 | 13 | — | 0100-giac-1.js |
| casLoad | 4669 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4673 | 9 | — | 0100-giac-1.js |
| casFailText | 4684 | 1 | — | 0100-giac-1.js |
| casPlain | 4691 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4692 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4697 | 6 | — | 0100-giac-1.js |
| casChecks | 4706 | 1 | — | 0100-giac-1.js |
| casSame | 4707 | 1 | — | 0100-giac-1.js |
| casClose | 4707 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4708 | 1 | — | 0100-giac-1.js |
| casCheck | 4708 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4715 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4745 | 21 | — | 0100-giac-1.js |
| casAngled | 4771 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4777 | 12 | — | 0100-giac-1.js |
| casSigned | 4792 | 9 | — | 0100-giac-1.js |
| casTry | 4802 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4948 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4971 | 64 | — | 0100-giac-1.js |
| whyNone | 5036 | 6 | — | 0100-giac-1.js |
| topArgs | 5043 | 10 | — | 0100-giac-1.js |
| orderNote | 5055 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5058 | 1 | — | 0100-giac-1.js |
| engineForm | 5059 | 1 | — | 0100-giac-1.js |
| exactAgain | 5070 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5081 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5119 | 15 | — | 0100-giac-1.js |
| quantityName | 5134 | 1 | — | 0100-giac-1.js |
| dimText | 5136 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5148 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5153 | 25 | — | 0100-giac-1.js |
| showPreview | 5186 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5198 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5199 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5200 | 36 | — | 0100-giac-1.js |
| inchHint | 5239 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5250 | 1 | — | 0100-giac-1.js |
| symbolNote | 5253 | 21 | — | 0100-giac-1.js |
| inchNote | 5274 | 11 | — | 0100-giac-1.js |
| cutMessage | 5286 | 6 | — | 0100-giac-1.js |
| commit | 5310 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5326 | 3 | — | 0100-giac-1.js |
| commitWork | 5329 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5610 | 1 | — | 0100-giac-1.js |
| keptStale | 5611 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5613 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5617 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5626 | 12 | — | 0100-giac-1.js |
| keepLine | 5638 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5679 | 20 | — | 0100-giac-1.js |
| releaseKept | 5701 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5733 | 1 | — | 0100-giac-1.js |
| keptCut | 5740 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5791 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5816 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5826 | 16 | — | 0100-giac-1.js |
| definitionMade | 5842 | 24 | — | 0100-giac-1.js |
| setInput | 5866 | 12 | — | 0100-giac-1.js |
| hasAns | 5884 | 1 | — | 0110-giac-2.js |
| ansResolved | 5885 | 14 | — | 0110-giac-2.js |
| ansAgain | 5904 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5928 | 7 | — | 0110-giac-2.js |
| announce | 5960 | 7 | — | 0110-giac-2.js |
| formBoxes | 5993 | 1 | — | 0110-giac-2.js |
| cfRow | 5995 | 1 | — | 0110-giac-2.js |
| cfCol | 5996 | 1 | — | 0110-giac-2.js |
| cfOp | 5997 | 1 | — | 0110-giac-2.js |
| cfBig | 5998 | 1 | — | 0110-giac-2.js |
| cfT | 5999 | 1 | — | 0110-giac-2.js |
| cfLbl | 6000 | 1 | — | 0110-giac-2.js |
| textWidth | 6100 | 1 | — | 0110-giac-2.js |
| cfTeX | 6102 | 1 | — | 0110-giac-2.js |
| renderTeX | 6103 | 4 | — | 0110-giac-2.js |
| scanBox | 6111 | 11 | — | 0110-giac-2.js |
| boxText | 6123 | 5 | — | 0110-giac-2.js |
| asUnknown | 6131 | 5 | — | 0110-giac-2.js |
| formUnknown | 6139 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6141 | 9 | — | 0110-giac-2.js |
| formVar | 6151 | 5 | — | 0110-giac-2.js |
| formValue | 6156 | 10 | — | 0110-giac-2.js |
| eqNames | 6167 | 4 | — | 0110-giac-2.js |
| countEq | 6171 | 1 | — | 0110-giac-2.js |
| formProblems | 6173 | 36 | — | 0110-giac-2.js |
| formMissing | 6210 | 9 | — | 0110-giac-2.js |
| openForm | 6220 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6343 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6405 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6429 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6479 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6483 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6518 | 7 | — | 0110-giac-2.js |
| showCellPos | 6525 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6530 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6559 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6569 | 1 | — | 0110-giac-2.js |
| buildEquations | 6570 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6604 | 2 | — | 0110-giac-2.js |
| removeEquation | 6606 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6617 | 6 | — | 0110-giac-2.js |
| eqSide | 6624 | 5 | — | 0110-giac-2.js |
| solveExpr | 6629 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6643 | 4 | — | 0110-giac-2.js |
| closeForm | 6647 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6659 | 4 | — | 0110-giac-2.js |
| focusBox | 6666 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6675 | 11 | — | 0110-giac-2.js |
| formEnter | 6689 | 17 | — | 0110-giac-2.js |
| formChanged | 6706 | 68 | — | 0110-giac-2.js |
| revealResult | 6778 | 14 | — | 0110-giac-2.js |
| formInsert | 6793 | 17 | — | 0110-giac-2.js |
| formCalculate | 6810 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6843 | 8 | — | 0110-giac-2.js |
| formRestore | 6851 | 8 | — | 0110-giac-2.js |
| formRemember | 6860 | 19 | — | 0110-giac-2.js |
| keepDraft | 6882 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6887 | 5 | — | 0110-giac-2.js |
| formStep | 6893 | 14 | — | 0110-giac-2.js |
| formClear | 6907 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6918 | 23 | — | 0110-giac-2.js |
| matrixCells | 6942 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6952 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6965 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6982 | 11 | — | 0110-giac-2.js |
| pasteValue | 6995 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7003 | 10 | — | 0110-giac-2.js |
| pastedValues | 7014 | 12 | — | 0110-giac-2.js |
| pasteText | 7028 | 6 | — | 0110-giac-2.js |
| clipApi | 7037 | 1 | — | 0110-giac-2.js |
| clipShow | 7040 | 4 | — | 0110-giac-2.js |
| clipLook | 7044 | 8 | — | 0110-giac-2.js |
| clipPaste | 7052 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7065 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7132 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7141 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7170 | 27 | — | 0110-giac-2.js |
| parseBlock | 7197 | 17 | — | 0110-giac-2.js |
| formPaste | 7214 | 42 | — | 0110-giac-2.js |
| splitTop | 7258 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7269 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7312 | 9 | — | 0110-giac-2.js |
| hasX | 7327 | 1 | — | 0110-giac-2.js |
| r6 | 7328 | 1 | — | 0110-giac-2.js |
| eqVars | 7329 | 4 | — | 0110-giac-2.js |
| formGraphable | 7333 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7353 | 12 | — | 0110-giac-2.js |
| around | 7365 | 1 | — | 0110-giac-2.js |
| pairText | 7366 | 1 | — | 0110-giac-2.js |
| formGraph | 7367 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7451 | 11 | — | 0120-giac-3.js |
| plotSystem | 7463 | 15 | — | 0120-giac-3.js |
| matrixRows | 7489 | 15 | — | 0120-giac-3.js |
| graphRoute | 7504 | 39 | — | 0120-giac-3.js |
| graphOf | 7543 | 23 | — | 0120-giac-3.js |
| graphLabel | 7567 | 2 | — | 0120-giac-3.js |
| plottable | 7574 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7583 | 1 | — | 0120-giac-3.js |
| beforeClose | 7585 | 4 | — | 0120-giac-3.js |
| selectBox | 7591 | 17 | — | 0120-giac-3.js |
| firstPart | 7610 | 1 | — | 0120-giac-3.js |
| referenceParts | 7624 | 1 | — | 0120-giac-3.js |
| referenceText | 7625 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7626 | 1 | — | 0120-giac-3.js |
| lineRefs | 7628 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7629 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7656 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7677 | 22 | — | 0120-giac-3.js |
| putAns | 7703 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7714 | 1 | — | 0120-giac-3.js |
| isOwnName | 7725 | 1 | — | 0120-giac-3.js |
| ansApart | 7726 | 1 | — | 0120-giac-3.js |
| ansFixed | 7727 | 12 | — | 0120-giac-3.js |
| ansNot | 7739 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7753 | 1 | — | 0120-giac-3.js |
| hasConstant | 7784 | 4 | — | 0120-giac-3.js |
| rowValue | 7789 | 9 | — | 0120-giac-3.js |
| insertText | 7801 | 1 | — | 0120-giac-3.js |
| wrapValue | 7802 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7805 | 7 | — | 0120-giac-3.js |
| roundHowText | 7813 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7819 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7825 | 1 | — | 0120-giac-3.js |
| sureZeros | 7830 | 5 | — | 0120-giac-3.js |
| farFrom | 7836 | 8 | — | 0120-giac-3.js |
| halfUlp | 7845 | 1 | — | 0120-giac-3.js |
| keptValue | 7853 | 8 | — | 0120-giac-3.js |
| applyUnc | 7863 | 1 | — | 0120-giac-3.js |
| settlePM | 7868 | 1 | — | 0120-giac-3.js |
| settleUnc | 7873 | 23 | — | 0120-giac-3.js |
| pmRight | 7913 | 1 | — | 0120-giac-3.js |
| lossKind | 7914 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7929 | 1 | — | 0120-giac-3.js |
| lossFound | 7933 | 18 | — | 0120-giac-3.js |
| settleLoss | 7953 | 35 | — | 0120-giac-3.js |
| lossPreview | 7990 | 6 | — | 0120-giac-3.js |
| decParts | 7998 | 1 | — | 0120-giac-3.js |
| sigDigits | 8000 | 1 | — | 0120-giac-3.js |
| roundSig | 8002 | 1 | — | 0120-giac-3.js |
| decAgree | 8004 | 1 | — | 0120-giac-3.js |
| curPrecision | 8006 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8010 | 1 | — | 0120-giac-3.js |
| ansBack | 8026 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8044 | 1 | — | 0120-giac-3.js |
| bigGet | 8050 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8053 | 1 | — | 0120-giac-3.js |
| bigTried | 8054 | 1 | — | 0120-giac-3.js |
| hpGet | 8055 | 1 | — | 0120-giac-3.js |
| selUnc | 8059 | 5 | — | 0120-giac-3.js |
| lineUsable | 8065 | 1 | — | 0120-giac-3.js |
| refApprox | 8067 | 7 | — | 0120-giac-3.js |
| refineRefs | 8078 | 36 | — | 0120-giac-3.js |
| askExact | 8120 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8128 | 10 | — | 0120-giac-3.js |
| knowSure | 8140 | 26 | — | 0120-giac-3.js |
| sureRefs | 8167 | 6 | — | 0120-giac-3.js |
| lineAgain | 8178 | 1 | — | 0120-giac-3.js |
| ungrouped | 8179 | 1 | — | 0120-giac-3.js |
| bigExact | 8180 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8221 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8233 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8239 | 4 | — | 0120-giac-3.js |
| insertResult | 8244 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8282 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8291 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8293 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8299 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8300 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8308 | 1 | — | 0120-giac-3.js |
| renderHistory | 8316 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8355 | 4 | — | 0120-giac-3.js |
| drawOlder | 8359 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8374 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8378 | 12 | — | 0120-giac-3.js |
| historyItem | 8391 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8454 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8480 | 16 | — | 0120-giac-3.js |
| oneItems | 8502 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8503 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8504 | 11 | — | 0120-giac-3.js |
| oneLines | 8515 | 14 | — | 0120-giac-3.js |
| edgeFade | 8531 | 6 | — | 0120-giac-3.js |
| fadeSel | 8541 | 1 | — | 0120-giac-3.js |
| fadesIn | 8542 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8555 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8567 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8597 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8649 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8650 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8658 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8693 | 1 | — | 0120-giac-3.js |
| historyMenu | 8694 | 93 | — | 0120-giac-3.js |
| functionOfX | 8790 | 8 | — | 0120-giac-3.js |
| outerParens | 8799 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8818 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8877 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8887 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8897 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8910 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8914 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8926 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8928 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8941 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8944 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8964 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8970 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8971 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8978 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9008 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9009 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9013 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9031 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9149 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9196 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9387 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9449 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9484 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9505 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10619 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10633 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10636 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10642 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10643 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10660 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10664 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10665 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10677 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10687 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10749 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10789 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10919 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10961 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10968 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10969 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10981 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10982 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10983 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10984 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10990 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11016 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 11025 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11091 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11133 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11142 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11151 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11160 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11170 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11184 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11200 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11205 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11217 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11218 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11220 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11223 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11229 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11242 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11243 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11245 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11252 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11270 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11281 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11286 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11300 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11316 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11323 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11331 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11332 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11381 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11383 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11427 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11445 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11453 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11474 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11475 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11488 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11504 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11538 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11552 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11559 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11560 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11572 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11577 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11737 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11747 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11765 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11774 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11795 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11801 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11822 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11828 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11838 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11853 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11885 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11890 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11929 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11959 | 4 | — | 0150-a-line-of-the.js |
| layers | 11963 | 17 | — | 0150-a-line-of-the.js |
| panel | 11982 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12027 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12102 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12110 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12131 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12136 | 14 | — | 0160-examples.js |
| runStarter | 12150 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12160 | 1 | — | 0160-examples.js |
| useExample | 12302 | 5 | — | 0160-examples.js |
| openExamples | 12307 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12341 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12381 | 7 | — | 0170-catalogs.js |
| catName | 12425 | 1 | — | 0170-catalogs.js |
| openCatalog | 12544 | 73 | — | 0170-catalogs.js |
| localName | 12622 | 6 | — | 0170-catalogs.js |
| catalogRow | 12628 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12669 | 11 | — | 0170-catalogs.js |
| useItem | 12680 | 5 | — | 0170-catalogs.js |
| unitText | 12722 | 5 | — | 0170-catalogs.js |
| loadSugData | 12727 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12734 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12762 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12778 | 15 | — | 0170-catalogs.js |
| unitsIn | 12795 | 14 | — | 0170-catalogs.js |
| unitNote | 12809 | 1 | — | 0170-catalogs.js |
| conversionChips | 12844 | 13 | — | 0170-catalogs.js |
| nameChips | 12859 | 40 | — | 0170-catalogs.js |
| unitCategory | 12900 | 4 | — | 0170-catalogs.js |
| showSuggest | 12904 | 11 | — | 0170-catalogs.js |
| applySuggest | 12916 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12937 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12979 | 62 | — | 0170-catalogs.js |
| argContext | 13047 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13066 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13102 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13130 | 1 | — | 0180-plot.js |
| topParts | 13132 | 12 | — | 0180-plot.js |
| topEquals | 13145 | 9 | — | 0180-plot.js |
| polarText | 13155 | 1 | — | 0180-plot.js |
| lineItems | 13157 | 28 | — | 0180-plot.js |
| equal2dKey | 13189 | 1 | — | 0180-plot.js |
| equal2dFor | 13190 | 9 | — | 0180-plot.js |
| plotItems | 13199 | 7 | — | 0180-plot.js |
| itemDefines | 13209 | 1 | — | 0180-plot.js |
| boxKind | 13224 | 1 | — | 0180-plot.js |
| tRange | 13226 | 1 | — | 0180-plot.js |
| sampleCurve | 13228 | 27 | — | 0180-plot.js |
| marchCells | 13257 | 48 | — | 0180-plot.js |
| gridAxis | 13305 | 1 | — | 0180-plot.js |
| computeImplicit | 13307 | 50 | — | 0180-plot.js |
| implicitWindow | 13358 | 8 | — | 0180-plot.js |
| shownExpr | 13369 | 1 | — | 0180-plot.js |
| setItems | 13370 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13410 | 1 | — | 0190-sliders.js |
| sliderLetters | 13412 | 10 | — | 0190-sliders.js |
| withSliders | 13423 | 4 | — | 0190-sliders.js |
| sliderOf | 13430 | 9 | — | 0190-sliders.js |
| sliderSet | 13439 | 5 | — | 0190-sliders.js |
| sliderValues | 13444 | 5 | — | 0190-sliders.js |
| sliderShown | 13449 | 1 | — | 0190-sliders.js |
| sliderBox | 13452 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13580 | 22 | — | 0190-sliders.js |
| sliderGif | 13604 | 39 | — | 0190-sliders.js |
| frameWithBand | 13644 | 12 | — | 0190-sliders.js |
| closedCurve | 13658 | 6 | — | 0190-sliders.js |
| selfCrossings | 13670 | 35 | — | 0190-sliders.js |
| crossesItself | 13705 | 38 | — | 0190-sliders.js |
| overlapShare | 13746 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13782 | 1 | — | 0190-sliders.js |
| curveValue | 13783 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13799 | 23 | — | 0190-sliders.js |
| computeCurves | 13822 | 12 | — | 0190-sliders.js |
| curvesBox | 13835 | 8 | — | 0190-sliders.js |
| drawCurves | 13843 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13863 | 10 | — | 0190-sliders.js |
| openPlot | 13873 | 204 | — | 0190-sliders.js |
| openPlotWith | 14085 | 30 | — | 0190-sliders.js |
| askEngine | 14120 | 4 | — | 0190-sliders.js |
| askNumber | 14129 | 4 | — | 0190-sliders.js |
| askText | 14135 | 1 | — | 0190-sliders.js |
| withoutC | 14139 | 8 | — | 0190-sliders.js |
| applyPending | 14148 | 45 | — | 0190-sliders.js |
| compute | 14193 | 98 | — | 0190-sliders.js |
| autoView | 14291 | 50 | — | 0190-sliders.js |
| ctlRoom | 14342 | 4 | — | 0190-sliders.js |
| withoutRoom | 14347 | 5 | — | 0190-sliders.js |
| gifRoom | 14353 | 5 | — | 0190-sliders.js |
| niceStep | 14358 | 6 | — | 0190-sliders.js |
| fmt | 14365 | 7 | — | 0190-sliders.js |
| gridValues | 14374 | 8 | — | 0190-sliders.js |
| viewOk | 14383 | 4 | — | 0190-sliders.js |
| draw | 14387 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14498 | 27 | — | 0190-sliders.js |
| shortValue | 14527 | 10 | — | 0190-sliders.js |
| zoom | 14537 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14568 | 134 | — | 0190-sliders.js |
| showPoint | 14702 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14728 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14776 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14777 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14782 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14798 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14802 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14803 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14818 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14847 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14857 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14878 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14930 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14934 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14935 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14937 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14941 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14952 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14963 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14973 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14999 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15015 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15036 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15043 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15050 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15069 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15087 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15089 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15102 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15129 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15131 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15136 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15149 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15157 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15159 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15179 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15202 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15208 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15215 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15234 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15265 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15277 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15290 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15292 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15297 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15303 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15304 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15306 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15307 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15314 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15325 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15353 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15421 | 62 | — | 0230-area.js |
| syncAreaBox | 15484 | 8 | — | 0230-area.js |
| setAreaOpen | 15494 | 11 | — | 0230-area.js |
| revToggled | 15507 | 11 | — | 0230-area.js |
| revFailed | 15526 | 6 | — | 0230-area.js |
| revLit | 15532 | 1 | — | 0230-area.js |
| revTo3d | 15533 | 25 | — | 0230-area.js |
| revHint | 15560 | 13 | — | 0230-area.js |
| revReady | 15575 | 7 | — | 0230-area.js |
| buildShapes | 15586 | 27 | — | 0230-area.js |
| buildShapes2d | 15613 | 1 | — | 0230-area.js |
| drawShape2d | 15616 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15628 | 23 | — | 0230-area.js |
| areaG | 15651 | 1 | — | 0230-area.js |
| areaTyped | 15655 | 1 | — | 0230-area.js |
| areaPairChanged | 15656 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15728 | 16 | — | 0230-area.js |
| findCrossings | 15748 | 35 | — | 0230-area.js |
| crossingsOver | 15786 | 12 | — | 0230-area.js |
| niceNumber | 15800 | 14 | — | 0230-area.js |
| short | 15814 | 1 | — | 0230-area.js |
| splitRoots | 15816 | 8 | — | 0230-area.js |
| computeArea | 15827 | 11 | — | 0230-area.js |
| areaNotDrawn | 15839 | 10 | — | 0230-area.js |
| areaKey | 15850 | 4 | — | 0230-area.js |
| showAreaMode | 15854 | 7 | — | 0230-area.js |
| setAreaMode | 15861 | 11 | — | 0230-area.js |
| revealArea | 15873 | 9 | — | 0230-area.js |
| computeAreaOnly | 15883 | 75 | — | 0230-area.js |
| seriesY | 15960 | 11 | — | 0230-area.js |
| drawArea | 15971 | 88 | — | 0230-area.js |
| fmtK | 16060 | 5 | — | 0230-area.js |
| revState | 16066 | 4 | — | 0230-area.js |
| revUndoable | 16070 | 12 | — | 0230-area.js |
| revRestore | 16082 | 7 | — | 0230-area.js |
| revOpen | 16090 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16109 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16110 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16112 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16117 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16129 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16132 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16147 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16181 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16188 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16196 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16217 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16227 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16231 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16286 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16288 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16426 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16453 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16536 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16682 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16714 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16727 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16743 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16744 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16746 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16758 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16771 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16778 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16782 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16793 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16999 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17016 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17181 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17199 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17202 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17226 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17246 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17253 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17278 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17291 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17357 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17470 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17505 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17518 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17548 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17570 | 1 | — | 0260-volume.js |
| shapeTo3d | 17572 | 7 | — | 0260-volume.js |
| buildVolume3d | 17579 | 143 | — | 0260-volume.js |
| volumeAuto | 17724 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17736 | 6 | — | 0260-volume.js |
| drawSphere | 17744 | 26 | — | 0260-volume.js |
| clearVolume | 17771 | 8 | — | 0260-volume.js |
| setVolumeShade | 17781 | 15 | — | 0260-volume.js |
| solidNow | 17804 | 7 | — | 0260-volume.js |
| showSolidValues | 17811 | 17 | — | 0260-volume.js |
| solidRefresh | 17829 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17834 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17841 | 30 | — | 0260-volume.js |
| volumeSetup | 17872 | 10 | — | 0260-volume.js |
| realRegion | 17892 | 10 | — | 0260-volume.js |
| findRealRegion | 17902 | 58 | — | 0260-volume.js |
| signChanges | 17961 | 9 | — | 0260-volume.js |
| polar | 17970 | 1 | — | 0260-volume.js |
| regionExpr | 17973 | 6 | — | 0260-volume.js |
| regionNumeric | 17981 | 10 | — | 0260-volume.js |
| regionDigits | 17992 | 1 | — | 0260-volume.js |
| regionExact | 17998 | 1 | — | 0260-volume.js |
| regionIntegral | 18001 | 9 | — | 0260-volume.js |
| aboutValue | 18011 | 1 | — | 0260-volume.js |
| computeVolume | 18014 | 32 | — | 0260-volume.js |
| encOffer | 18049 | 9 | — | 0260-volume.js |
| computeSurface | 18060 | 64 | — | 0260-volume.js |
| encD | 18147 | 1 | — | 0260-volume.js |
| encGrid | 18149 | 5 | — | 0260-volume.js |
| encParts | 18155 | 22 | — | 0260-volume.js |
| encEdge | 18179 | 14 | — | 0260-volume.js |
| nearSimples | 18194 | 12 | — | 0260-volume.js |
| nearSimple | 18206 | 1 | — | 0260-volume.js |
| shiftSq | 18208 | 1 | — | 0260-volume.js |
| encValues | 18210 | 1 | — | 0260-volume.js |
| encRound | 18212 | 39 | — | 0260-volume.js |
| encRect | 18253 | 33 | — | 0260-volume.js |
| encSum | 18288 | 28 | — | 0260-volume.js |
| encNumeric | 18318 | 6 | — | 0260-volume.js |
| encText | 18325 | 12 | — | 0260-volume.js |
| encExpr | 18339 | 13 | — | 0260-volume.js |
| encIntegral | 18354 | 20 | — | 0260-volume.js |
| encRegion | 18377 | 34 | — | 0260-volume.js |
| computeEnclosed | 18412 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18502 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18503 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18516 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18528 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18549 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18551 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18651 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18724 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18741 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18741 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18743 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18750 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18765 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18773 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18779 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18813 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18823 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18835 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18919 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18925 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18934 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19013 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19015 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19024 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19049 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19080 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19146 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19166 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19179 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19190 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19191 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19197 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19255 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19256 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19256 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19257 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19258 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19259 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19260 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19297 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19311 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19312 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19318 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19342 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19351 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19386 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19393 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19396 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19403 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19421 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19425 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19451 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19458 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19463 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19464 | 184 | — | 0290-3d-plot-1.js |
| zRange3d | 19649 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19662 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19712 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19720 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19736 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19770 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19788 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19789 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19796 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19802 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19814 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19819 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19834 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19853 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19874 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19924 | 10 | — | 0290-3d-plot-1.js |
| labText | 19935 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19938 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19939 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19950 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19965 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19970 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19989 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20004 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20033 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20035 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20037 | 1 | — | 0290-3d-plot-1.js |
| digits | 20039 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20049 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20053 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20060 | 29 | — | 0290-3d-plot-1.js |
| digText | 20090 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20099 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20101 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20103 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20107 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20119 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20199 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20208 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20224 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20231 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20404 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20431 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20460 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20481 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20493 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20506 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20519 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20577 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20580 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20609 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20687 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20718 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20759 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20804 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20811 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20817 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20826 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20831 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20837 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20838 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20839 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20843 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20844 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20845 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20853 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20905 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20929 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20986 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21016 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21049 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21073 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21080 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21139 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21146 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21357 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21376 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21419 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21422 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21423 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21425 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21429 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21435 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21550 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21599 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21619 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21754 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21767 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21824 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21945 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22110 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22153 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22354 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22375 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22377 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22388 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22407 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22438 | 1 | — | 0310-3d-plot-3.js |
| pp | 22440 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22443 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22450 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22460 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22467 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22505 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22545 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22553 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22560 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22590 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22592 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22599 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22616 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22630 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22705 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22820 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22890 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22919 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22972 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22997 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23056 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23068 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23320 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23324 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24111 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24124 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24145 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24176 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24396 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24397 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24399 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24408 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24409 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24411 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24414 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24415 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24421 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24432 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24433 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24446 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24479 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24493 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24513 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24536 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24560 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24581 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24596 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24616 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24642 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24652 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24676 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24689 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24715 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25252 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25258 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25260 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25279 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25337 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25341 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25347 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25355 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25367 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25573 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25576 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25579 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25580 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25581 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25607 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25614 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25626 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25635 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25655 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25678 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25684 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25688 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25707 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25745 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25789 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25823 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25825 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25826 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25832 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25834 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25846 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25859 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25871 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25882 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25901 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25914 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25936 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25943 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25955 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25960 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26005 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26033 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26048 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26085 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26153 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26373 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26398 | 14 | — | 0380-user-definitions.js |
| noteNames | 26413 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26432 | 8 | — | 0380-user-definitions.js |
| noArgument | 26441 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26442 | 27 | — | 0380-user-definitions.js |
| renameDef | 26473 | 9 | — | 0380-user-definitions.js |
| defsNow | 26483 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26489 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26505 | 1 | — | 0380-user-definitions.js |
| openDefs | 26506 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26652 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26660 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26679 | 9 | — | 0390-exchange-rates.js |
| openRates | 26688 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26722 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26732 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26733 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26742 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26753 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26763 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26807 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26828 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26840 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26853 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26866 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26867 | 28 | — | 0400-history-search-selection.js |
| selKey | 26900 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26901 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26925 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26950 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26958 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26987 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26995 | 12 | — | 0400-history-search-selection.js |
| selMore | 27007 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27080 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27085 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27097 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27098 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27114 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27123 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27148 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27173 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27187 | 7 | — | 0410-memory-keys.js |
| showMemory | 27194 | 10 | — | 0410-memory-keys.js |
| memOp | 27210 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27228 | 3 | — | 0410-memory-keys.js |
| memAdd | 27233 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27301 | 9 | — | 0420-what-is-new.js |
| NEWS_221 | 27310 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27315 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27332 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27342 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27348 | 5 | — | 0420-what-is-new.js |
| closeNews | 27355 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27356 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27412 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27435 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27436 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27439 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27450 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27452 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27481 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27491 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27496 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27505 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27555 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27557 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27573 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27582 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27591 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27609 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27631 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27649 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27658 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27675 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27678 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27684 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27693 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27703 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27714 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27738 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27759 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27760 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27774 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27780 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27786 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27801 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27905 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27912 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27940 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27946 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27955 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27962 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27969 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27971 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27977 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27982 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27987 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27988 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27989 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27998 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28003 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28014 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28021 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28045 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28048 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28065 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28096 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28103 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28106 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28109 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28113 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28124 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28143 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28362 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28380 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28382 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28390 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28393 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28402 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28409 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28416 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28444 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28445 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28449 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28461 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28475 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28537 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28570 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28658 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28671 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28704 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28768 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28770 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28808 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28815 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28817 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28818 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28820 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28820 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28822 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28824 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28827 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28831 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28831 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28833 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28834 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28835 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28837 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28839 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28852 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28856 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28857 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28861 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28920 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28930 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28940 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29038 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29112 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29161 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29235 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29275 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29281 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29339 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29346 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29348 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29368 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29369 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29370 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29372 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29375 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29376 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29422 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29437 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29441 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29447 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29453 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29499 | 1 | — | 0450-conversion.js |
| fuelFrom | 29500 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29503 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29522 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29524 | 5 | — | 0460-statistics-1.js |
| statNum | 29530 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29545 | 5 | — | 0460-statistics-1.js |
| statVal | 29554 | 4 | — | 0460-statistics-1.js |
| statPlain | 29566 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29577 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29589 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29601 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29614 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29621 | 4 | — | 0460-statistics-1.js |
| statMedian | 29631 | 1 | — | 0460-statistics-1.js |
| statSum | 29635 | 5 | — | 0460-statistics-1.js |
| statOne | 29641 | 17 | — | 0460-statistics-1.js |
| allSame | 29661 | 1 | — | 0460-statistics-1.js |
| statLine | 29664 | 17 | — | 0460-statistics-1.js |
| statR2 | 29683 | 10 | — | 0460-statistics-1.js |
| statModels | 29694 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29811 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29824 | 21 | — | 0460-statistics-1.js |
| slipKey | 29873 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29875 | 155 | — | 0460-statistics-1.js |
| importDecode | 30045 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30062 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30083 | 7 | — | 0460-statistics-1.js |
| importParse | 30091 | 33 | — | 0460-statistics-1.js |
| importFailText | 30124 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30135 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30150 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30225 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30249 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30255 | 2 | — | 0460-statistics-1.js |
| noteWord | 30259 | 1 | — | 0460-statistics-1.js |
| noteUses | 30261 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30275 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30949 | 9 | — | 0460-statistics-1.js |
| DISTS | 30959 | 7 | — | 0460-statistics-1.js |
| distCheck | 30968 | 7 | — | 0460-statistics-1.js |
| distPdf | 30976 | 14 | — | 0460-statistics-1.js |
| distMoments | 31011 | 7 | — | 0470-statistics-2.js |
| distRange | 31018 | 8 | — | 0470-statistics-2.js |
| distExpr | 31032 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31049 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31092 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31120 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31136 | 8 | — | 0470-statistics-2.js |
| tickNum | 31144 | 1 | — | 0470-statistics-2.js |
| binStep | 31148 | 10 | — | 0470-statistics-2.js |
| statPoly | 31159 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31180 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31182 | 1 | — | 0470-statistics-2.js |
| statsNow | 31188 | 1 | — | 0470-statistics-2.js |
| statsWith | 31195 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31207 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31230 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31244 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31986 | 5 | — | 0470-statistics-2.js |
| convertPane | 31993 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32000 | 207 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32413 | 1 | — | 0480-tools-1.js |
| toolMatches | 32414 | 6 | — | 0480-tools-1.js |
| toolTexts | 32425 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32438 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32447 | 4 | — | 0480-tools-1.js |
| toolMoment | 32456 | 1 | — | 0480-tools-1.js |
| toolCopy | 32457 | 1 | — | 0480-tools-1.js |
| toolKeep | 32458 | 1 | — | 0480-tools-1.js |
| toolMemo | 32460 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32461 | 1 | — | 0480-tools-1.js |
| itApi | 32462 | 8 | — | 0480-tools-1.js |
| loadCAD | 32471 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32477 | 4 | — | 0480-tools-1.js |
| cadApi | 32481 | 12 | — | 0480-tools-1.js |
| openCAD | 32493 | 4 | — | 0480-tools-1.js |
| pickCad | 32499 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32524 | 8 | — | 0480-tools-1.js |
| cadArrived | 32532 | 26 | — | 0480-tools-1.js |
| loadAR | 32559 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32562 | 4 | — | 0480-tools-1.js |
| arApi | 32568 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32575 | 3 | — | 0480-tools-1.js |
| loadTech | 32581 | 4 | — | 0480-tools-1.js |
| jsonOf | 32585 | 1 | — | 0480-tools-1.js |
| techApi | 32586 | 23 | — | 0480-tools-1.js |
| openTech | 32609 | 3 | — | 0480-tools-1.js |
| addToolLine | 32614 | 14 | histPinned | 0480-tools-1.js |
| openToolLine | 32629 | 1 | — | 0480-tools-1.js |
| itKindOf | 32634 | 15 | — | 0480-tools-1.js |
| itWork | 32649 | 4 | — | 0480-tools-1.js |
| itPreview | 32654 | 8 | — | 0480-tools-1.js |
| itCommit | 32663 | 11 | — | 0480-tools-1.js |
| updateItBand | 32677 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32693 | 3 | — | 0480-tools-1.js |
| useTool | 32696 | 11 | — | 0480-tools-1.js |
| toolRow | 32707 | 5 | — | 0480-tools-1.js |
| openTools | 32712 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32778 | 2 | — | 0480-tools-1.js |
| PV | 32781 | 23 | — | 0480-tools-1.js |
| PHYS | 32806 | 144 | — | 0480-tools-1.js |
| sigDigits | 32951 | 8 | — | 0480-tools-1.js |
| sigRound | 32961 | 13 | — | 0480-tools-1.js |
| unitShow | 32975 | 1 | — | 0480-tools-1.js |
| supNum | 32976 | 1 | — | 0480-tools-1.js |
| unitDim | 32979 | 8 | — | 0480-tools-1.js |
| closedExpr | 32990 | 1 | — | 0480-tools-1.js |
| physValue | 32991 | 15 | — | 0480-tools-1.js |
| physParse | 33007 | 6 | — | 0480-tools-1.js |
| physSolve | 33014 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 33055 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33250 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33251 | 1 | — | 0480-tools-1.js |
| prRng | 33254 | 5 | — | 0480-tools-1.js |
| prGcd | 33259 | 1 | — | 0480-tools-1.js |
| prQ | 33260 | 1 | — | 0480-tools-1.js |
| prQtext | 33261 | 1 | — | 0480-tools-1.js |
| prPoly | 33264 | 9 | — | 0480-tools-1.js |
| prMake | 33274 | 75 | — | 0480-tools-1.js |
| prSteps | 33350 | 1 | — | 0480-tools-1.js |
| prAsk | 33351 | 6 | — | 0480-tools-1.js |
| prAnswer | 33358 | 8 | — | 0480-tools-1.js |
| prParts | 33367 | 7 | — | 0480-tools-1.js |
| prJudge | 33375 | 23 | — | 0480-tools-1.js |
| prHint | 33399 | 11 | — | 0480-tools-1.js |
| prRedo | 33410 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33411 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33412 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33416 | 2 | — | 0480-tools-1.js |
| prIsIT | 33418 | 1 | — | 0480-tools-1.js |
| prSub | 33419 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33420 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33421 | 76 | — | 0480-tools-1.js |
| prAskIT | 33497 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33523 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33535 | 18 | — | 0480-tools-1.js |
| prHintIT | 33554 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33582 | 32 | — | 0480-tools-1.js |
| itGoName | 33730 | 6 | — | 0490-tools-2.js |
| itGo | 33736 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33741 | 23 | — | 0490-tools-2.js |
| openITIndex | 33764 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33778 | 13 | — | 0490-tools-2.js |
| prPrint | 33791 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33801 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33911 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33995 | 1 | — | 0490-tools-2.js |
| cardOf | 34004 | 1 | — | 0490-tools-2.js |
| levelName | 34005 | 1 | — | 0490-tools-2.js |
| openLearn | 34006 | 30 | — | 0490-tools-2.js |
| cardGraph | 34037 | 37 | — | 0490-tools-2.js |
| cardExample | 34078 | 18 | — | 0490-tools-2.js |
| cardSection | 34096 | 1 | — | 0490-tools-2.js |
| symLearned | 34113 | 1 | — | 0490-tools-2.js |
| symDictInto | 34114 | 26 | — | 0490-tools-2.js |
| symExample | 34144 | 7 | — | 0490-tools-2.js |
| symSlider | 34152 | 28 | — | 0490-tools-2.js |
| openSymCard | 34181 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34208 | 33 | — | 0490-tools-2.js |
| openCard | 34242 | 34 | — | 0490-tools-2.js |
| autoArgs | 34277 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34287 | 27 | — | 0490-tools-2.js |
| keyWhere | 34318 | 8 | — | 0490-tools-2.js |
| howShown | 34326 | 1 | — | 0490-tools-2.js |
| howGo | 34327 | 1 | — | 0490-tools-2.js |
| howRow | 34328 | 9 | — | 0490-tools-2.js |
| cardForLine | 34338 | 24 | — | 0490-tools-2.js |
| cardKeys | 34363 | 1 | — | 0490-tools-2.js |
| cardHow | 34368 | 7 | — | 0490-tools-2.js |
| lsE | 34376 | 1 | — | 0490-tools-2.js |
| lsS | 34377 | 1 | — | 0490-tools-2.js |
| ownText | 34379 | 1 | — | 0490-tools-2.js |
| lessonFill | 34390 | 10 | — | 0490-tools-2.js |
| prHow | 34402 | 1 | — | 0490-tools-2.js |
| unitSheet | 34405 | 10 | — | 0490-tools-2.js |
| newestLine | 34418 | 1 | — | 0490-tools-2.js |
| openToolId | 34419 | 1 | — | 0490-tools-2.js |
| open3dTry | 34420 | 7 | — | 0490-tools-2.js |
| needLine | 34427 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34428 | 36 | — | 0490-tools-2.js |
| openAppCard | 34464 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34483 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34488 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34496 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34508 | 8 | — | 0500-lists.js |
| openLists | 34516 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34526 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34593 | 2 | — | 0510-result-actions.js |
| copyActs | 34595 | 1 | — | 0510-result-actions.js |
| valueSheet | 34596 | 6 | — | 0510-result-actions.js |
| resultSheet | 34610 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34623 | 7 | — | 0510-result-actions.js |
| keepResult | 34637 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34811 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35019 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35059 | 1 | — | 0520-settings.js |
| updateChips | 35060 | 14 | — | 0520-settings.js |
| fitBar | 35082 | 6 | — | 0520-settings.js |
| fitEntry | 35102 | 15 | — | 0520-settings.js |
| fieldInSight | 35118 | 6 | — | 0520-settings.js |
| newScreen | 35128 | 5 | — | 0520-settings.js |
| setPrecisionNow | 35138 | 10 | — | 0520-settings.js |
| precisionOther | 35149 | 6 | — | 0520-settings.js |
| precisionSheet | 35155 | 8 | — | 0520-settings.js |
| cycle | 35163 | 7 | — | 0520-settings.js |
| quickNow | 35177 | 1 | — | 0520-settings.js |
| quickSheet | 35178 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35200 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35222 | 5 | — | 0530-about.js |
| shareApp | 35228 | 6 | — | 0530-about.js |
| sendFeedback | 35236 | 9 | — | 0530-about.js |
| openAbout | 35245 | 51 | — | 0530-about.js |
| loadLicenses | 35297 | 10 | — | 0530-about.js |
| openLicenses | 35307 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35337 | 1 | — | 0540-pro.js |
| proPrompt | 35343 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35380 | 5 | — | 0540-pro.js |
| openTerms | 35388 | 1 | — | 0540-pro.js |
| cautionLine | 35394 | 4 | — | 0540-pro.js |
| joinSentences | 35399 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35404 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35416 | 1 | — | 0540-pro.js |
| PRO_LINE | 35418 | 24 | — | 0540-pro.js |
| PRO_INFO | 35443 | 32 | — | 0540-pro.js |
| proFeatures | 35479 | 7 | — | 0540-pro.js |
| proIco | 35509 | 6 | — | 0540-pro.js |
| freeFeatures | 35516 | 6 | — | 0540-pro.js |
| openPro | 35522 | 7 | — | 0540-pro.js |
| proStrip | 35533 | 18 | — | 0540-pro.js |
| fillPro | 35551 | 78 | — | 0540-pro.js |
| buyPro | 35629 | 4 | — | 0540-pro.js |
| restorePro | 35633 | 5 | — | 0540-pro.js |
| proChanged | 35639 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35655 | 30 | — | 0550-export.js |
| plainNumber | 35690 | 4 | — | 0550-export.js |
| clearHistImport | 35702 | 4 | histImport | 0550-export.js |
| importHistory | 35706 | 6 | histImport | 0550-export.js |
| csvContext | 35727 | 6 | — | 0550-export.js |
| readContext | 35733 | 13 | — | 0550-export.js |
| mapSnapshot | 35746 | 1 | — | 0550-export.js |
| fitFormOk | 35751 | 1 | — | 0550-export.js |
| histArith | 35752 | 1 | — | 0550-export.js |
| histValueOk | 35753 | 1 | — | 0550-export.js |
| saysExact | 35756 | 1 | — | 0550-export.js |
| keptValueOk | 35757 | 1 | — | 0550-export.js |
| histDec | 35765 | 1 | — | 0550-export.js |
| histKindCell | 35773 | 1 | — | 0550-export.js |
| histValueCell | 35781 | 1 | — | 0550-export.js |
| histSolFits | 35784 | 9 | — | 0550-export.js |
| histValueFits | 35796 | 21 | — | 0550-export.js |
| histToolFromFile | 35821 | 15 | — | 0550-export.js |
| exprForm | 35840 | 1 | — | 0550-export.js |
| histKeyExpr | 35841 | 1 | — | 0550-export.js |
| histFromComma | 35843 | 7 | — | 0550-export.js |
| histFromFile | 35854 | 6 | — | 0550-export.js |
| histExprFromFile | 35863 | 4 | — | 0550-export.js |
| histMinute | 35869 | 1 | — | 0550-export.js |
| histFileSame | 35882 | 23 | — | 0550-export.js |
| histAnswerKey | 35908 | 6 | — | 0550-export.js |
| histSameLine | 35917 | 2 | — | 0550-export.js |
| renumberRead | 35923 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35938 | 6 | — | 0550-export.js |
| parseHistoryFile | 35945 | 94 | — | 0550-export.js |
| histCsvKey | 36064 | 1 | — | 0550-export.js |
| readHistoryFile | 36073 | 85 | histPinned | 0550-export.js |
| historyFileText | 36162 | 1 | — | 0550-export.js |
| exportHistory | 36165 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36196 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36201 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36209 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36219 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36225 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36234 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36252 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36282 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36305 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36312 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36347 | 7 | — | 0570-back-pause.js |
| resetKeys | 36358 | 5 | — | 0570-back-pause.js |
| resetSheet | 36363 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36388 | 12 | — | 0570-back-pause.js |
| undoReady | 36402 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36406 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36408 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36411 | 7 | — | 0570-back-pause.js |
| resetAll | 36418 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36448 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36457 | 23 | — | 0570-back-pause.js |
| defsOf | 36480 | 1 | — | 0570-back-pause.js |
| namesGone | 36482 | 10 | — | 0570-back-pause.js |
| putBackLater | 36495 | 7 | — | 0570-back-pause.js |
| lostSheet | 36504 | 10 | — | 0570-back-pause.js |
| resetUndo | 36514 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36575 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36584 | 4 | — | 0570-back-pause.js |
| plainObj | 36588 | 1 | — | 0570-back-pause.js |
| keptInner | 36590 | 1 | — | 0570-back-pause.js |
| nameOk | 36592 | 1 | — | 0570-back-pause.js |
| textOk | 36593 | 1 | — | 0570-back-pause.js |
| defVarOk | 36594 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36595 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36598 | 2 | — | 0570-back-pause.js |
| backupValue | 36601 | 57 | — | 0570-back-pause.js |
| backupCheck | 36661 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36710 | 4 | — | 0570-back-pause.js |
| utf8Size | 36735 | 10 | — | 0570-back-pause.js |
| megabytes | 36745 | 1 | — | 0570-back-pause.js |
| groupedInt | 36746 | 1 | — | 0570-back-pause.js |
| backupOver | 36748 | 35 | — | 0570-back-pause.js |
| backupData | 36784 | 24 | — | 0570-back-pause.js |
| backupExport | 36808 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36845 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36859 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36877 | 13 | — | 0570-back-pause.js |
| backupArrived | 36891 | 7 | — | 0570-back-pause.js |
| backupSheet | 36899 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36929 | 1 | — | 0570-back-pause.js |
| defineEach | 36931 | 13 | — | 0570-back-pause.js |
| backupApply | 36944 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36995 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36996 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37029 | 3 | — | 0580-boot.js |
| activeSkin | 37032 | 1 | — | 0580-boot.js |
| skinFace | 37034 | 6 | — | 0580-boot.js |
| openSettingAt | 37041 | 8 | — | 0580-boot.js |
| openThemes | 37050 | 5 | — | 0580-boot.js |
| closeSkinTip | 37060 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37061 | 21 | skinTip | 0580-boot.js |
| tellBars | 37085 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37095 | 7 | — | 0580-boot.js |
| addKeyHint | 37103 | 4 | — | 0580-boot.js |
| syncKeyHints | 37107 | 6 | — | 0580-boot.js |
| fitKeyHints | 37115 | 13 | — | 0580-boot.js |
| applyTheme | 37129 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37160 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37184 | 20 | — | 0580-boot.js |
| chooseLanguage | 37207 | 5 | — | 0580-boot.js |
| langAutoLabel | 37213 | 5 | — | 0580-boot.js |
| langAutoNote | 37218 | 1 | — | 0580-boot.js |
| setLanguage | 37219 | 25 | — | 0580-boot.js |
| boot | 37268 | 29 | — | 0580-boot.js |
| startupMark | 37302 | 8 | — | 0580-boot.js |
| startEngine | 37310 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
