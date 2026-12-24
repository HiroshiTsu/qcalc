# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,146、ページの関数の一番上の関数 1,664、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23147 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31047 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30078 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24534 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5187 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22891 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25972 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27946 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34603 | 208 | settings | 0520-settings.js |
| buildConverter | 31799 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openPlot | 13705 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16625 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25186 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21977 | 195 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9038 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 32853 | 187 | tools | 0480-tools-1.js |
| build3d | 19294 | 184 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20970 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20061 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16848 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21769 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11412 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29678 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26325 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32604 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16368 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17411 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4660 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16120 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14400 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11580 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1795 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2785 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28180 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1639 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10771 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1802 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2290 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2526 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26497 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8161 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2750 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26625 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29951 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1799 | 50 | 2 | keepLine, releaseKept |
| histSel | 1777 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1804 | 7 | 2 | liveCell, liveCellOff |
| page | 2086 | 7 | 2 | setPage, settingsChanged |
| sugData | 12529 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1779 | 5 | 2 | memAdd, memOp |
| backupTip | 36773 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1777 | 4 | 2 | closeNews, showNews |
| fromBand | 1805 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5151 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5151 | 3 | 2 | commit, commitWork |
| skinTip | 36838 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1777 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1804 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1875 | 2 | 2 | autoFold, foldKeys |
| refitT | 808 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 889 | 1 | 2 | openSettings, saveSettings |
| livePending | 1803 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5151 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11963 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12529 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35478 | 1 | 2 | clearHistImport, importHistory |
| S | 857 | 82 | 1 | openSettings |
| NF | 928 | 44 | 1 | applyNumFmt |
| commaMode | 928 | 34 | 1 | applyNumFmt |
| engineReady | 3434 | 11 | 1 | startEngine |
| ansNos | 1657 | 10 | 1 | setAnsNos |
| PRO | 1203 | 6 | 1 | proChanged |
| keysFolded | 2334 | 6 | 1 | foldKeys |
| dualKeys | 2290 | 5 | 1 | applyDualKeys |
| histTouching | 1818 | 4 | 1 | histTouchEnd |
| rpnKeys | 2245 | 4 | 1 | buildKeypad |
| digitsSeen | 27384 | 4 | 1 | digitsMark |
| histReveal | 1808 | 3 | 1 | revealHistLine |
| pinch | 1935 | 3 | 1 | bindPinch |
| engineName | 34991 | 3 | 1 | startEngine |
| ansFromPage | 569 | 2 | 1 | setAnsFromPage |
| liveRes | 1803 | 2 | 1 | showPreview |
| progEl | 2462 | 2 | 1 | progBand |
| previewTimer | 3434 | 2 | 1 | exprChanged |
| busyTimer | 5151 | 2 | 1 | commitWork |
| flashTimer | 5474 | 2 | 1 | flashRecorded |
| heldTimer | 377 | 1 | 1 | heldNote |
| fitScales | 808 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 336 | 1 | — | 0020-helpers.js |
| trf | 339 | 1 | — | 0020-helpers.js |
| vibrate | 344 | 1 | — | 0020-helpers.js |
| toast | 349 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 378 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 383 | 7 | toastTimer | 0020-helpers.js |
| copyText | 392 | 4 | — | 0020-helpers.js |
| openUrl | 396 | 4 | — | 0020-helpers.js |
| manualLang | 410 | 1 | — | 0020-helpers.js |
| manualUrl | 411 | 1 | — | 0020-helpers.js |
| manualPdf | 412 | 1 | — | 0020-helpers.js |
| loadManual | 413 | 11 | — | 0020-helpers.js |
| openManualWeb | 425 | 4 | — | 0020-helpers.js |
| openManual | 430 | 13 | — | 0020-helpers.js |
| renderManual | 443 | 32 | — | 0020-helpers.js |
| manualGo | 475 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 575 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 786 | 1 | — | 0040-settings.js |
| clampText | 787 | 1 | — | 0040-settings.js |
| textFactor | 788 | 1 | — | 0040-settings.js |
| textScale | 789 | 1 | — | 0040-settings.js |
| histScale | 790 | 1 | — | 0040-settings.js |
| wrapMode | 798 | 1 | — | 0040-settings.js |
| wrapChars | 799 | 1 | — | 0040-settings.js |
| applyWrap | 800 | 5 | — | 0040-settings.js |
| applyTextSize | 809 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 825 | 5 | refitT | 0040-settings.js |
| setTextFactor | 832 | 8 | — | 0040-settings.js |
| saveSettings | 890 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 910 | 4 | — | 0050-number-format.js |
| localeFormat | 917 | 11 | — | 0050-number-format.js |
| groupLike | 935 | 14 | — | 0050-number-format.js |
| applyNumFmt | 950 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 982 | 14 | — | 0050-number-format.js |
| isDigit | 996 | 1 | — | 0050-number-format.js |
| ungroupDots | 1002 | 5 | — | 0050-number-format.js |
| unApart | 1010 | 1 | — | 0050-number-format.js |
| toInternal | 1011 | 12 | — | 0050-number-format.js |
| basedPoint | 1024 | 1 | — | 0050-number-format.js |
| toDisplay | 1029 | 1 | — | 0050-number-format.js |
| answerDisplay | 1031 | 1 | — | 0050-number-format.js |
| withSigns | 1032 | 7 | — | 0050-number-format.js |
| displayed | 1039 | 8 | — | 0050-number-format.js |
| mathSource | 1064 | 13 | — | 0050-number-format.js |
| commaMath | 1078 | 17 | — | 0050-number-format.js |
| decSign | 1096 | 1 | — | 0050-number-format.js |
| digitSpaces | 1108 | 25 | — | 0050-number-format.js |
| groupedRun | 1136 | 11 | — | 0050-number-format.js |
| barsProblem | 1150 | 5 | — | 0050-number-format.js |
| formatProblem | 1156 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1204 | 8 | — | 0060-pro.js |
| proOffered | 1212 | 1 | — | 0060-pro.js |
| hasPro | 1213 | 1 | — | 0060-pro.js |
| proGate | 1284 | 6 | — | 0060-pro.js |
| maxPrecision | 1290 | 1 | — | 0060-pro.js |
| try3dLeft | 1300 | 4 | — | 0060-pro.js |
| can3d | 1304 | 1 | — | 0060-pro.js |
| may3d | 1306 | 1 | — | 0060-pro.js |
| open3dOk | 1308 | 6 | — | 0060-pro.js |
| startTry3d | 1314 | 6 | — | 0060-pro.js |
| endTry3d | 1321 | 7 | — | 0060-pro.js |
| showTry3d | 1328 | 1 | — | 0060-pro.js |
| trycadLeft | 1333 | 1 | — | 0060-pro.js |
| trycadMark | 1337 | 1 | — | 0060-pro.js |
| trycadWasOn | 1338 | 1 | — | 0060-pro.js |
| cadOk | 1339 | 12 | — | 0060-pro.js |
| endTrycad | 1351 | 6 | — | 0060-pro.js |
| left3d | 1359 | 6 | — | 0060-pro.js |
| reviewApi | 1389 | 4 | — | 0060-pro.js |
| reviewRec | 1393 | 1 | — | 0060-pro.js |
| installTime | 1401 | 6 | — | 0060-pro.js |
| reviewWhy | 1408 | 22 | — | 0060-pro.js |
| reviewMoment | 1431 | 6 | — | 0060-pro.js |
| askReview | 1437 | 6 | — | 0060-pro.js |
| reviewNote | 1443 | 1 | — | 0060-pro.js |
| noteUse | 1449 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1454 | 9 | — | 0060-pro.js |
| reviewDone | 1464 | 7 | — | 0060-pro.js |
| decimalsOnly | 1478 | 1 | — | 0060-pro.js |
| optsFor | 1479 | 4 | — | 0060-pro.js |
| addNotes | 1486 | 4 | — | 0060-pro.js |
| exactBeside | 1493 | 4 | — | 0060-pro.js |
| plainerForms | 1497 | 17 | — | 0060-pro.js |
| engineOpts | 1514 | 7 | — | 0060-pro.js |
| timeLimit | 1544 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1562 | 14 | — | 0070-history.js |
| histLineCheck | 1604 | 16 | — | 0070-history.js |
| validAnsNo | 1620 | 1 | — | 0070-history.js |
| histNoOf | 1638 | 1 | — | 0070-history.js |
| numberLines | 1641 | 6 | histNo | 0070-history.js |
| ansSkip | 1656 | 1 | — | 0070-history.js |
| setAnsNos | 1665 | 4 | ansNos | 0070-history.js |
| ansOf | 1671 | 13 | — | 0070-history.js |
| ansFollowHistory | 1686 | 9 | — | 0070-history.js |
| ansOfNow | 1696 | 7 | — | 0070-history.js |
| keepAsAns | 1705 | 15 | — | 0070-history.js |
| ansNowIndex | 1721 | 6 | — | 0070-history.js |
| ansNowAt | 1728 | 6 | — | 0070-history.js |
| toAsk | 1749 | 1 | — | 0070-history.js |
| askUses | 1750 | 16 | — | 0070-history.js |
| saveHistoryNow | 1767 | 1 | — | 0070-history.js |
| trimHistory | 1770 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1829 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1835 | 1 | — | 0080-elements-1.js |
| histUser | 1836 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1837 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1863 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1878 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1889 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1911 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1917 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1936 | 1 | — | 0080-elements-1.js |
| pinchApply | 1939 | 9 | — | 0080-elements-1.js |
| freezeLong | 1952 | 9 | — | 0080-elements-1.js |
| thawLong | 1961 | 1 | — | 0080-elements-1.js |
| bindPinch | 1962 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2072 | 1 | — | 0080-elements-1.js |
| makeKey | 2111 | 45 | — | 0080-elements-1.js |
| bindPress | 2159 | 25 | — | 0080-elements-1.js |
| openVarPop | 2187 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2201 | 1 | — | 0080-elements-1.js |
| symPage | 2205 | 23 | — | 0080-elements-1.js |
| symFields | 2229 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2246 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2292 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2315 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2316 | 12 | — | 0080-elements-1.js |
| foldKeys | 2335 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2351 | 35 | — | 0080-elements-1.js |
| setPage | 2386 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2399 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2412 | 9 | — | 0080-elements-1.js |
| progOn | 2432 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2433 | 4 | — | 0080-elements-1.js |
| progType | 2438 | 7 | — | 0080-elements-1.js |
| progInt | 2446 | 5 | — | 0080-elements-1.js |
| progParts | 2451 | 11 | — | 0080-elements-1.js |
| progBand | 2463 | 10 | progEl | 0080-elements-1.js |
| progSave | 2473 | 1 | — | 0080-elements-1.js |
| rpnClean | 2489 | 10 | — | 0080-elements-1.js |
| rpnItem | 2500 | 8 | — | 0080-elements-1.js |
| rpnLine | 2509 | 1 | — | 0080-elements-1.js |
| rpnFill | 2511 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2518 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2525 | 1 | — | 0080-elements-1.js |
| rpnSave | 2527 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2528 | 1 | — | 0080-elements-1.js |
| rpnKey | 2532 | 7 | — | 0080-elements-1.js |
| rpnArg | 2542 | 14 | — | 0080-elements-1.js |
| rpnWork | 2559 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2569 | 1 | — | 0080-elements-1.js |
| rpnTake | 2570 | 15 | — | 0080-elements-1.js |
| rpnOp | 2585 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2610 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2621 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2632 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2638 | 7 | — | 0080-elements-1.js |
| rpnShown | 2649 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2662 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2693 | 6 | — | 0080-elements-1.js |
| progRefresh | 2700 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2705 | 37 | — | 0080-elements-1.js |
| offerUndo | 2751 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2756 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2774 | 8 | — | 0080-elements-1.js |
| tgt | 2786 | 1 | — | 0080-elements-1.js |
| targetChanged | 2787 | 1 | — | 0080-elements-1.js |
| boxSelected | 2789 | 1 | — | 0080-elements-1.js |
| insert | 2790 | 32 | — | 0080-elements-1.js |
| naturalKey | 2827 | 17 | — | 0080-elements-1.js |
| naturalMove | 2846 | 11 | — | 0080-elements-1.js |
| mlOn | 2865 | 1 | — | 0080-elements-1.js |
| mlSetup | 2876 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2907 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2909 | 1 | — | 0080-elements-1.js |
| mlFromField | 2913 | 22 | — | 0080-elements-1.js |
| mlPlain | 2935 | 6 | — | 0080-elements-1.js |
| mlChanged | 2943 | 11 | — | 0080-elements-1.js |
| mlText | 2954 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2955 | 2 | — | 0080-elements-1.js |
| mlWords | 2958 | 5 | — | 0080-elements-1.js |
| mlInsert | 2964 | 10 | — | 0080-elements-1.js |
| mlAction | 2975 | 8 | — | 0080-elements-1.js |
| action | 2983 | 91 | — | 0080-elements-1.js |
| toggleKeyboard | 3075 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3194 | 14 | — | 0080-elements-1.js |
| autosize | 3208 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3230 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3237 | 15 | — | 0080-elements-1.js |
| revealX | 3252 | 15 | — | 0080-elements-1.js |
| focusExpr | 3267 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3285 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3327 | 1 | — | 0086-key-modes.js |
| kmParen | 3329 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3335 | 5 | — | 0086-key-modes.js |
| kmBuild | 3340 | 11 | — | 0086-key-modes.js |
| kmTitle | 3351 | 1 | — | 0086-key-modes.js |
| kmChoose | 3352 | 5 | — | 0086-key-modes.js |
| kmSet | 3357 | 4 | — | 0086-key-modes.js |
| kmSync | 3362 | 22 | — | 0086-key-modes.js |
| kmLeave | 3385 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3389 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3407 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3418 | 6 | — | 0090-elements-2.js |
| normalizeField | 3424 | 7 | — | 0090-elements-2.js |
| noteField | 3441 | 9 | — | 0090-elements-2.js |
| stepField | 3450 | 13 | — | 0090-elements-2.js |
| syncTyping | 3465 | 1 | — | 0090-elements-2.js |
| exprChanged | 3466 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3487 | 1 | — | 0090-elements-2.js |
| asRead | 3488 | 1 | — | 0090-elements-2.js |
| treeProblem | 3490 | 17 | — | 0090-elements-2.js |
| isOpen | 3508 | 1 | — | 0090-elements-2.js |
| updateMathView | 3512 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3542 | 9 | — | 0090-elements-2.js |
| mathMarks | 3554 | 9 | — | 0090-elements-2.js |
| naturalSource | 3566 | 8 | — | 0090-elements-2.js |
| revealAt | 3574 | 10 | — | 0090-elements-2.js |
| revealIn | 3585 | 5 | — | 0090-elements-2.js |
| inputNotes | 3622 | 75 | — | 0090-elements-2.js |
| withNotes | 3699 | 10 | — | 0090-elements-2.js |
| previewFor | 3711 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3736 | 9 | — | 0090-elements-2.js |
| previewRefs | 3748 | 9 | — | 0090-elements-2.js |
| runPreview | 3757 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3794 | 16 | — | 0090-elements-2.js |
| shownText | 3811 | 6 | — | 0090-elements-2.js |
| displayResult | 3817 | 6 | — | 0090-elements-2.js |
| copyResultText | 3825 | 5 | — | 0090-elements-2.js |
| latexOf | 3833 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3867 | 20 | — | 0090-elements-2.js |
| ungroupText | 3889 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3895 | 4 | — | 0090-elements-2.js |
| resultText | 3899 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3910 | 40 | — | 0090-elements-2.js |
| supText | 3963 | 1 | — | 0090-elements-2.js |
| topApprox | 3965 | 13 | — | 0090-elements-2.js |
| resultLines | 3979 | 7 | — | 0090-elements-2.js |
| hasUnits | 3987 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3993 | 7 | — | 0090-elements-2.js |
| numberNodes | 4003 | 41 | — | 0090-elements-2.js |
| plainInto | 4045 | 14 | — | 0090-elements-2.js |
| groupText | 4065 | 14 | — | 0090-elements-2.js |
| mathWords | 4083 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4147 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4178 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4215 | 7 | — | 0090-elements-2.js |
| showResult | 4222 | 20 | — | 0090-elements-2.js |
| showReply | 4242 | 1 | — | 0090-elements-2.js |
| fitLines | 4245 | 33 | — | 0090-elements-2.js |
| isMathWord | 4281 | 1 | — | 0090-elements-2.js |
| mathResult | 4284 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4424 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4425 | 6 | — | 0090-elements-2.js |
| localMessage | 4431 | 13 | — | 0090-elements-2.js |
| sayable | 4452 | 1 | — | 0090-elements-2.js |
| POLE | 4453 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4454 | 1 | — | 0090-elements-2.js |
| typedCall | 4456 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4460 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4471 | 1 | — | 0100-giac-1.js |
| casKind | 4475 | 4 | — | 0100-giac-1.js |
| lateReply | 4479 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4481 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4492 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4493 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4503 | 7 | — | 0100-giac-1.js |
| casHint | 4511 | 13 | — | 0100-giac-1.js |
| casLoad | 4527 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4531 | 9 | — | 0100-giac-1.js |
| casFailText | 4542 | 1 | — | 0100-giac-1.js |
| casPlain | 4549 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4550 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4555 | 6 | — | 0100-giac-1.js |
| casChecks | 4564 | 1 | — | 0100-giac-1.js |
| casSame | 4565 | 1 | — | 0100-giac-1.js |
| casClose | 4565 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4566 | 1 | — | 0100-giac-1.js |
| casCheck | 4566 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4573 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4603 | 21 | — | 0100-giac-1.js |
| casAngled | 4629 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4635 | 12 | — | 0100-giac-1.js |
| casSigned | 4650 | 9 | — | 0100-giac-1.js |
| casTry | 4660 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4806 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4829 | 64 | — | 0100-giac-1.js |
| whyNone | 4894 | 6 | — | 0100-giac-1.js |
| topArgs | 4901 | 10 | — | 0100-giac-1.js |
| orderNote | 4913 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4916 | 1 | — | 0100-giac-1.js |
| engineForm | 4917 | 1 | — | 0100-giac-1.js |
| exactAgain | 4928 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4939 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4977 | 15 | — | 0100-giac-1.js |
| quantityName | 4992 | 1 | — | 0100-giac-1.js |
| dimText | 4994 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5006 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5011 | 25 | — | 0100-giac-1.js |
| showPreview | 5044 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5056 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5057 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5058 | 36 | — | 0100-giac-1.js |
| inchHint | 5097 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5108 | 1 | — | 0100-giac-1.js |
| symbolNote | 5111 | 21 | — | 0100-giac-1.js |
| inchNote | 5132 | 11 | — | 0100-giac-1.js |
| cutMessage | 5144 | 6 | — | 0100-giac-1.js |
| commit | 5168 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5184 | 3 | — | 0100-giac-1.js |
| commitWork | 5187 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5468 | 1 | — | 0100-giac-1.js |
| keptStale | 5469 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5471 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5475 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5482 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5528 | 19 | — | 0100-giac-1.js |
| releaseKept | 5549 | 31 | kept | 0100-giac-1.js |
| keptCut | 5586 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5637 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5662 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5672 | 16 | — | 0100-giac-1.js |
| definitionMade | 5688 | 24 | — | 0100-giac-1.js |
| setInput | 5712 | 12 | — | 0100-giac-1.js |
| hasAns | 5730 | 1 | — | 0110-giac-2.js |
| ansResolved | 5731 | 14 | — | 0110-giac-2.js |
| ansAgain | 5750 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5774 | 7 | — | 0110-giac-2.js |
| announce | 5806 | 7 | — | 0110-giac-2.js |
| formBoxes | 5839 | 1 | — | 0110-giac-2.js |
| cfRow | 5841 | 1 | — | 0110-giac-2.js |
| cfCol | 5842 | 1 | — | 0110-giac-2.js |
| cfOp | 5843 | 1 | — | 0110-giac-2.js |
| cfBig | 5844 | 1 | — | 0110-giac-2.js |
| cfT | 5845 | 1 | — | 0110-giac-2.js |
| cfLbl | 5846 | 1 | — | 0110-giac-2.js |
| textWidth | 5946 | 1 | — | 0110-giac-2.js |
| cfTeX | 5948 | 1 | — | 0110-giac-2.js |
| renderTeX | 5949 | 4 | — | 0110-giac-2.js |
| scanBox | 5957 | 11 | — | 0110-giac-2.js |
| boxText | 5969 | 5 | — | 0110-giac-2.js |
| asUnknown | 5977 | 5 | — | 0110-giac-2.js |
| formUnknown | 5985 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5987 | 9 | — | 0110-giac-2.js |
| formVar | 5997 | 5 | — | 0110-giac-2.js |
| formValue | 6002 | 10 | — | 0110-giac-2.js |
| eqNames | 6013 | 4 | — | 0110-giac-2.js |
| countEq | 6017 | 1 | — | 0110-giac-2.js |
| formProblems | 6019 | 36 | — | 0110-giac-2.js |
| formMissing | 6056 | 9 | — | 0110-giac-2.js |
| openForm | 6066 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6189 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6251 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6275 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6325 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6329 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6364 | 7 | — | 0110-giac-2.js |
| showCellPos | 6371 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6376 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6405 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6415 | 1 | — | 0110-giac-2.js |
| buildEquations | 6416 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6450 | 2 | — | 0110-giac-2.js |
| removeEquation | 6452 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6463 | 6 | — | 0110-giac-2.js |
| eqSide | 6470 | 5 | — | 0110-giac-2.js |
| solveExpr | 6475 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6489 | 4 | — | 0110-giac-2.js |
| closeForm | 6493 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6505 | 4 | — | 0110-giac-2.js |
| focusBox | 6512 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6521 | 11 | — | 0110-giac-2.js |
| formEnter | 6535 | 17 | — | 0110-giac-2.js |
| formChanged | 6552 | 68 | — | 0110-giac-2.js |
| revealResult | 6624 | 14 | — | 0110-giac-2.js |
| formInsert | 6639 | 17 | — | 0110-giac-2.js |
| formCalculate | 6656 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6689 | 8 | — | 0110-giac-2.js |
| formRestore | 6697 | 8 | — | 0110-giac-2.js |
| formRemember | 6706 | 19 | — | 0110-giac-2.js |
| keepDraft | 6728 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6733 | 5 | — | 0110-giac-2.js |
| formStep | 6739 | 14 | — | 0110-giac-2.js |
| formClear | 6753 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6764 | 23 | — | 0110-giac-2.js |
| matrixCells | 6788 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6798 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6811 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6828 | 11 | — | 0110-giac-2.js |
| pasteValue | 6841 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6849 | 10 | — | 0110-giac-2.js |
| pastedValues | 6860 | 12 | — | 0110-giac-2.js |
| pasteText | 6874 | 6 | — | 0110-giac-2.js |
| clipApi | 6883 | 1 | — | 0110-giac-2.js |
| clipShow | 6886 | 4 | — | 0110-giac-2.js |
| clipLook | 6890 | 8 | — | 0110-giac-2.js |
| clipPaste | 6898 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6911 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6978 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6987 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7016 | 27 | — | 0110-giac-2.js |
| parseBlock | 7043 | 17 | — | 0110-giac-2.js |
| formPaste | 7060 | 42 | — | 0110-giac-2.js |
| splitTop | 7104 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7115 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7158 | 9 | — | 0110-giac-2.js |
| hasX | 7173 | 1 | — | 0110-giac-2.js |
| r6 | 7174 | 1 | — | 0110-giac-2.js |
| eqVars | 7175 | 4 | — | 0110-giac-2.js |
| formGraphable | 7179 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7199 | 12 | — | 0110-giac-2.js |
| around | 7211 | 1 | — | 0110-giac-2.js |
| pairText | 7212 | 1 | — | 0110-giac-2.js |
| formGraph | 7213 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7297 | 11 | — | 0120-giac-3.js |
| plotSystem | 7309 | 15 | — | 0120-giac-3.js |
| matrixRows | 7335 | 15 | — | 0120-giac-3.js |
| graphRoute | 7350 | 39 | — | 0120-giac-3.js |
| graphOf | 7389 | 23 | — | 0120-giac-3.js |
| graphLabel | 7413 | 2 | — | 0120-giac-3.js |
| plottable | 7420 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7429 | 1 | — | 0120-giac-3.js |
| beforeClose | 7431 | 4 | — | 0120-giac-3.js |
| selectBox | 7437 | 17 | — | 0120-giac-3.js |
| firstPart | 7456 | 1 | — | 0120-giac-3.js |
| referenceParts | 7470 | 1 | — | 0120-giac-3.js |
| referenceText | 7471 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7472 | 1 | — | 0120-giac-3.js |
| lineRefs | 7474 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7475 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7502 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7523 | 22 | — | 0120-giac-3.js |
| putAns | 7549 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7560 | 1 | — | 0120-giac-3.js |
| isOwnName | 7571 | 1 | — | 0120-giac-3.js |
| ansApart | 7572 | 1 | — | 0120-giac-3.js |
| ansFixed | 7573 | 12 | — | 0120-giac-3.js |
| ansNot | 7585 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7599 | 1 | — | 0120-giac-3.js |
| hasConstant | 7630 | 4 | — | 0120-giac-3.js |
| rowValue | 7635 | 9 | — | 0120-giac-3.js |
| insertText | 7647 | 1 | — | 0120-giac-3.js |
| wrapValue | 7648 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7651 | 7 | — | 0120-giac-3.js |
| roundHowText | 7659 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7665 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7671 | 1 | — | 0120-giac-3.js |
| sureZeros | 7676 | 5 | — | 0120-giac-3.js |
| farFrom | 7682 | 8 | — | 0120-giac-3.js |
| halfUlp | 7691 | 1 | — | 0120-giac-3.js |
| keptValue | 7699 | 8 | — | 0120-giac-3.js |
| applyUnc | 7709 | 1 | — | 0120-giac-3.js |
| settlePM | 7714 | 1 | — | 0120-giac-3.js |
| settleUnc | 7719 | 23 | — | 0120-giac-3.js |
| pmRight | 7759 | 1 | — | 0120-giac-3.js |
| lossKind | 7760 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7775 | 1 | — | 0120-giac-3.js |
| lossFound | 7779 | 18 | — | 0120-giac-3.js |
| settleLoss | 7799 | 35 | — | 0120-giac-3.js |
| lossPreview | 7836 | 6 | — | 0120-giac-3.js |
| decParts | 7844 | 1 | — | 0120-giac-3.js |
| sigDigits | 7846 | 1 | — | 0120-giac-3.js |
| roundSig | 7848 | 1 | — | 0120-giac-3.js |
| decAgree | 7850 | 1 | — | 0120-giac-3.js |
| curPrecision | 7852 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7856 | 1 | — | 0120-giac-3.js |
| ansBack | 7872 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7890 | 1 | — | 0120-giac-3.js |
| bigGet | 7896 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7899 | 1 | — | 0120-giac-3.js |
| bigTried | 7900 | 1 | — | 0120-giac-3.js |
| hpGet | 7901 | 1 | — | 0120-giac-3.js |
| selUnc | 7905 | 5 | — | 0120-giac-3.js |
| lineUsable | 7911 | 1 | — | 0120-giac-3.js |
| refApprox | 7913 | 7 | — | 0120-giac-3.js |
| refineRefs | 7924 | 36 | — | 0120-giac-3.js |
| askExact | 7966 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7974 | 10 | — | 0120-giac-3.js |
| knowSure | 7986 | 26 | — | 0120-giac-3.js |
| sureRefs | 8013 | 6 | — | 0120-giac-3.js |
| lineAgain | 8024 | 1 | — | 0120-giac-3.js |
| ungrouped | 8025 | 1 | — | 0120-giac-3.js |
| bigExact | 8026 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8067 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8079 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8085 | 4 | — | 0120-giac-3.js |
| insertResult | 8090 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8128 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8137 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8139 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8145 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8146 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8154 | 1 | — | 0120-giac-3.js |
| renderHistory | 8162 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8201 | 4 | — | 0120-giac-3.js |
| drawOlder | 8205 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8220 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8224 | 12 | — | 0120-giac-3.js |
| historyItem | 8237 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8300 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8326 | 16 | — | 0120-giac-3.js |
| oneItems | 8348 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8349 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8350 | 11 | — | 0120-giac-3.js |
| oneLines | 8361 | 14 | — | 0120-giac-3.js |
| edgeFade | 8377 | 6 | — | 0120-giac-3.js |
| fadeSel | 8387 | 1 | — | 0120-giac-3.js |
| fadesIn | 8388 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8401 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8410 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8440 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8491 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8492 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8500 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8535 | 1 | — | 0120-giac-3.js |
| historyMenu | 8536 | 93 | — | 0120-giac-3.js |
| functionOfX | 8632 | 8 | — | 0120-giac-3.js |
| outerParens | 8641 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8660 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8719 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8729 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8739 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8752 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8756 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8768 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8770 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8783 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8786 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8806 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8812 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8813 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8820 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8850 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8851 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8855 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8873 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8991 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9038 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9227 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9289 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9321 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9342 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10456 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10470 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10473 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10479 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10480 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10497 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10501 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10502 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10514 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10524 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10586 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10626 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10755 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10797 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10804 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10805 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10817 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10818 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10819 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10820 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10826 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10852 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10860 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10926 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10968 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10977 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10986 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10995 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11005 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11019 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11035 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11040 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11052 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11053 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11055 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11058 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11064 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11077 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11078 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11080 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11087 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11105 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11116 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11121 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11135 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11151 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11158 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11166 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11167 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11216 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11218 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11262 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11280 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11288 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11309 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11310 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11323 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11339 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11373 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11387 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11394 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11395 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11407 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11412 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11572 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11582 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11600 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11609 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11630 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11636 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11657 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11663 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11673 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11688 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11720 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11725 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11764 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11794 | 4 | — | 0150-a-line-of-the.js |
| layers | 11798 | 17 | — | 0150-a-line-of-the.js |
| panel | 11817 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11862 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11935 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11943 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11964 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11969 | 14 | — | 0160-examples.js |
| runStarter | 11983 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11993 | 1 | — | 0160-examples.js |
| useExample | 12135 | 5 | — | 0160-examples.js |
| openExamples | 12140 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12174 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12214 | 7 | — | 0170-catalogs.js |
| catName | 12258 | 1 | — | 0170-catalogs.js |
| openCatalog | 12377 | 73 | — | 0170-catalogs.js |
| localName | 12455 | 6 | — | 0170-catalogs.js |
| catalogRow | 12461 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12502 | 11 | — | 0170-catalogs.js |
| useItem | 12513 | 5 | — | 0170-catalogs.js |
| unitText | 12555 | 5 | — | 0170-catalogs.js |
| loadSugData | 12560 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12567 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12595 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12611 | 15 | — | 0170-catalogs.js |
| unitsIn | 12628 | 14 | — | 0170-catalogs.js |
| unitNote | 12642 | 1 | — | 0170-catalogs.js |
| conversionChips | 12677 | 13 | — | 0170-catalogs.js |
| nameChips | 12692 | 40 | — | 0170-catalogs.js |
| unitCategory | 12733 | 4 | — | 0170-catalogs.js |
| showSuggest | 12737 | 11 | — | 0170-catalogs.js |
| applySuggest | 12749 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12770 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12812 | 62 | — | 0170-catalogs.js |
| argContext | 12880 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12898 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12934 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12962 | 1 | — | 0180-plot.js |
| topParts | 12964 | 12 | — | 0180-plot.js |
| topEquals | 12977 | 9 | — | 0180-plot.js |
| polarText | 12987 | 1 | — | 0180-plot.js |
| lineItems | 12989 | 28 | — | 0180-plot.js |
| equal2dKey | 13021 | 1 | — | 0180-plot.js |
| equal2dFor | 13022 | 9 | — | 0180-plot.js |
| plotItems | 13031 | 7 | — | 0180-plot.js |
| itemDefines | 13041 | 1 | — | 0180-plot.js |
| boxKind | 13056 | 1 | — | 0180-plot.js |
| tRange | 13058 | 1 | — | 0180-plot.js |
| sampleCurve | 13060 | 27 | — | 0180-plot.js |
| marchCells | 13089 | 48 | — | 0180-plot.js |
| gridAxis | 13137 | 1 | — | 0180-plot.js |
| computeImplicit | 13139 | 50 | — | 0180-plot.js |
| implicitWindow | 13190 | 8 | — | 0180-plot.js |
| shownExpr | 13201 | 1 | — | 0180-plot.js |
| setItems | 13202 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13242 | 1 | — | 0190-sliders.js |
| sliderLetters | 13244 | 10 | — | 0190-sliders.js |
| withSliders | 13255 | 4 | — | 0190-sliders.js |
| sliderOf | 13262 | 9 | — | 0190-sliders.js |
| sliderSet | 13271 | 5 | — | 0190-sliders.js |
| sliderValues | 13276 | 5 | — | 0190-sliders.js |
| sliderShown | 13281 | 1 | — | 0190-sliders.js |
| sliderBox | 13284 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13412 | 22 | — | 0190-sliders.js |
| sliderGif | 13436 | 39 | — | 0190-sliders.js |
| frameWithBand | 13476 | 12 | — | 0190-sliders.js |
| closedCurve | 13490 | 6 | — | 0190-sliders.js |
| selfCrossings | 13502 | 35 | — | 0190-sliders.js |
| crossesItself | 13537 | 38 | — | 0190-sliders.js |
| overlapShare | 13578 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13614 | 1 | — | 0190-sliders.js |
| curveValue | 13615 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13631 | 23 | — | 0190-sliders.js |
| computeCurves | 13654 | 12 | — | 0190-sliders.js |
| curvesBox | 13667 | 8 | — | 0190-sliders.js |
| drawCurves | 13675 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13695 | 10 | — | 0190-sliders.js |
| openPlot | 13705 | 204 | — | 0190-sliders.js |
| openPlotWith | 13917 | 30 | — | 0190-sliders.js |
| askEngine | 13952 | 4 | — | 0190-sliders.js |
| askNumber | 13961 | 4 | — | 0190-sliders.js |
| askText | 13967 | 1 | — | 0190-sliders.js |
| withoutC | 13971 | 8 | — | 0190-sliders.js |
| applyPending | 13980 | 45 | — | 0190-sliders.js |
| compute | 14025 | 98 | — | 0190-sliders.js |
| autoView | 14123 | 50 | — | 0190-sliders.js |
| ctlRoom | 14174 | 4 | — | 0190-sliders.js |
| withoutRoom | 14179 | 5 | — | 0190-sliders.js |
| gifRoom | 14185 | 5 | — | 0190-sliders.js |
| niceStep | 14190 | 6 | — | 0190-sliders.js |
| fmt | 14197 | 7 | — | 0190-sliders.js |
| gridValues | 14206 | 8 | — | 0190-sliders.js |
| viewOk | 14215 | 4 | — | 0190-sliders.js |
| draw | 14219 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14330 | 27 | — | 0190-sliders.js |
| shortValue | 14359 | 10 | — | 0190-sliders.js |
| zoom | 14369 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14400 | 134 | — | 0190-sliders.js |
| showPoint | 14534 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14560 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14608 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14609 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14614 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14630 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14634 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14635 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14650 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14679 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14689 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14710 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14762 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14766 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14767 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14769 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14773 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14784 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14795 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14805 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14831 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14847 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14868 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14875 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14882 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14901 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14919 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14921 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14934 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14961 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14963 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14968 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14981 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14989 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14991 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15011 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15034 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15040 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15047 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15066 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15097 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15109 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15122 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15124 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15129 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15135 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15136 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15138 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15139 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15146 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15157 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15185 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15253 | 62 | — | 0230-area.js |
| syncAreaBox | 15316 | 8 | — | 0230-area.js |
| setAreaOpen | 15326 | 11 | — | 0230-area.js |
| revToggled | 15339 | 11 | — | 0230-area.js |
| revFailed | 15358 | 6 | — | 0230-area.js |
| revLit | 15364 | 1 | — | 0230-area.js |
| revTo3d | 15365 | 25 | — | 0230-area.js |
| revHint | 15392 | 13 | — | 0230-area.js |
| revReady | 15407 | 7 | — | 0230-area.js |
| buildShapes | 15418 | 27 | — | 0230-area.js |
| buildShapes2d | 15445 | 1 | — | 0230-area.js |
| drawShape2d | 15448 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15460 | 23 | — | 0230-area.js |
| areaG | 15483 | 1 | — | 0230-area.js |
| areaTyped | 15487 | 1 | — | 0230-area.js |
| areaPairChanged | 15488 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15560 | 16 | — | 0230-area.js |
| findCrossings | 15580 | 35 | — | 0230-area.js |
| crossingsOver | 15618 | 12 | — | 0230-area.js |
| niceNumber | 15632 | 14 | — | 0230-area.js |
| short | 15646 | 1 | — | 0230-area.js |
| splitRoots | 15648 | 8 | — | 0230-area.js |
| computeArea | 15659 | 11 | — | 0230-area.js |
| areaNotDrawn | 15671 | 10 | — | 0230-area.js |
| areaKey | 15682 | 4 | — | 0230-area.js |
| showAreaMode | 15686 | 7 | — | 0230-area.js |
| setAreaMode | 15693 | 11 | — | 0230-area.js |
| revealArea | 15705 | 9 | — | 0230-area.js |
| computeAreaOnly | 15715 | 75 | — | 0230-area.js |
| seriesY | 15792 | 11 | — | 0230-area.js |
| drawArea | 15803 | 88 | — | 0230-area.js |
| fmtK | 15892 | 5 | — | 0230-area.js |
| revState | 15898 | 4 | — | 0230-area.js |
| revUndoable | 15902 | 12 | — | 0230-area.js |
| revRestore | 15914 | 7 | — | 0230-area.js |
| revOpen | 15922 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15941 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15942 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15944 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15949 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15961 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15964 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15979 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16013 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16020 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16028 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16049 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16059 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16063 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16118 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16120 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16258 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16285 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16368 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16514 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16546 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16559 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16575 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16576 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16578 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16590 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16603 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16610 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16614 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16625 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16831 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16848 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17013 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17031 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17034 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17058 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17078 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17085 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17110 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17123 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17189 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17302 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17337 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17350 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17380 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17402 | 1 | — | 0260-volume.js |
| shapeTo3d | 17404 | 7 | — | 0260-volume.js |
| buildVolume3d | 17411 | 143 | — | 0260-volume.js |
| volumeAuto | 17556 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17568 | 6 | — | 0260-volume.js |
| drawSphere | 17576 | 26 | — | 0260-volume.js |
| clearVolume | 17603 | 8 | — | 0260-volume.js |
| setVolumeShade | 17613 | 15 | — | 0260-volume.js |
| solidNow | 17636 | 7 | — | 0260-volume.js |
| showSolidValues | 17643 | 17 | — | 0260-volume.js |
| solidRefresh | 17661 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17666 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17673 | 30 | — | 0260-volume.js |
| volumeSetup | 17704 | 10 | — | 0260-volume.js |
| realRegion | 17724 | 10 | — | 0260-volume.js |
| findRealRegion | 17734 | 58 | — | 0260-volume.js |
| signChanges | 17793 | 9 | — | 0260-volume.js |
| polar | 17802 | 1 | — | 0260-volume.js |
| regionExpr | 17805 | 6 | — | 0260-volume.js |
| regionNumeric | 17813 | 10 | — | 0260-volume.js |
| regionDigits | 17824 | 1 | — | 0260-volume.js |
| regionExact | 17830 | 1 | — | 0260-volume.js |
| regionIntegral | 17833 | 9 | — | 0260-volume.js |
| aboutValue | 17843 | 1 | — | 0260-volume.js |
| computeVolume | 17846 | 32 | — | 0260-volume.js |
| encOffer | 17881 | 9 | — | 0260-volume.js |
| computeSurface | 17892 | 64 | — | 0260-volume.js |
| encD | 17979 | 1 | — | 0260-volume.js |
| encGrid | 17981 | 5 | — | 0260-volume.js |
| encParts | 17987 | 22 | — | 0260-volume.js |
| encEdge | 18011 | 14 | — | 0260-volume.js |
| nearSimples | 18026 | 12 | — | 0260-volume.js |
| nearSimple | 18038 | 1 | — | 0260-volume.js |
| shiftSq | 18040 | 1 | — | 0260-volume.js |
| encValues | 18042 | 1 | — | 0260-volume.js |
| encRound | 18044 | 39 | — | 0260-volume.js |
| encRect | 18085 | 33 | — | 0260-volume.js |
| encSum | 18120 | 28 | — | 0260-volume.js |
| encNumeric | 18150 | 6 | — | 0260-volume.js |
| encText | 18157 | 12 | — | 0260-volume.js |
| encExpr | 18171 | 13 | — | 0260-volume.js |
| encIntegral | 18186 | 20 | — | 0260-volume.js |
| encRegion | 18209 | 34 | — | 0260-volume.js |
| computeEnclosed | 18244 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18334 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18335 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18348 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18360 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18381 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18383 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18483 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18556 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18573 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18573 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18575 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18582 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18597 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18605 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18611 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18645 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18655 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18667 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18751 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18757 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18766 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18845 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18847 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18856 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18881 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18912 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18978 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18998 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19011 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19022 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19023 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19029 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19087 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19088 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19088 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19089 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19090 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19091 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19092 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19129 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19143 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19144 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19150 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19174 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19183 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19218 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19225 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19228 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19235 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19253 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19257 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19281 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19288 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19293 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19294 | 184 | — | 0290-3d-plot-1.js |
| zRange3d | 19479 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19492 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19542 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19550 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19566 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19600 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19618 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19619 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19626 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19632 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19644 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19649 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19664 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19683 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19704 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19754 | 10 | — | 0290-3d-plot-1.js |
| labText | 19765 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19768 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19769 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19780 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19795 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19800 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19819 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19834 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19863 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19865 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19867 | 1 | — | 0290-3d-plot-1.js |
| digits | 19869 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19879 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19883 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19890 | 29 | — | 0290-3d-plot-1.js |
| digText | 19920 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19929 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19931 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19933 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19937 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19949 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20029 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20038 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20054 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20061 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20234 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20261 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20290 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20311 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20323 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20336 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20349 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20407 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20410 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20439 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20517 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20548 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20589 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20634 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20641 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20647 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20656 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20661 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20667 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20668 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20669 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20673 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20674 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20675 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20683 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20735 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20759 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20816 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20846 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20877 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20901 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20908 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20963 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20970 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21181 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21200 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21243 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21246 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21247 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21249 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21253 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21259 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21374 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21423 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21443 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21578 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21591 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21648 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21769 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21934 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21977 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22177 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22198 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22200 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22211 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22230 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22261 | 1 | — | 0310-3d-plot-3.js |
| pp | 22263 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22266 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22273 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22283 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22290 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22328 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22368 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22376 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22383 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22413 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22415 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22422 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22439 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22453 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22528 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22643 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22713 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22742 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22795 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22820 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22879 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22891 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23143 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23147 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23930 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23943 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23964 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23995 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24215 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24216 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24218 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24227 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24228 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24230 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24233 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24234 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24240 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24251 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24252 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24265 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24298 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24312 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24332 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24355 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24379 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24400 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24415 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24435 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24461 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24471 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24495 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24508 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24534 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25071 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25077 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25079 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25098 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25156 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25160 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25166 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25174 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25186 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25392 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25395 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25398 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25399 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25400 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25426 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25433 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25445 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25454 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25474 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25497 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25503 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25507 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25526 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25564 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25608 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25642 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25644 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25645 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25651 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25653 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25665 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25678 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25690 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25701 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25720 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25733 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25755 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25762 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25774 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25779 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25824 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25852 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25867 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25904 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25972 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26192 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26217 | 14 | — | 0380-user-definitions.js |
| noteNames | 26232 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26251 | 8 | — | 0380-user-definitions.js |
| noArgument | 26260 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26261 | 27 | — | 0380-user-definitions.js |
| renameDef | 26292 | 9 | — | 0380-user-definitions.js |
| defsNow | 26302 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26308 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26324 | 1 | — | 0380-user-definitions.js |
| openDefs | 26325 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26471 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26479 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26498 | 9 | — | 0390-exchange-rates.js |
| openRates | 26507 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26541 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26551 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26552 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26561 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26572 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26582 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26626 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26647 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26659 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26672 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26685 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26686 | 28 | — | 0400-history-search-selection.js |
| selKey | 26719 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26720 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26744 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26769 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26777 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26806 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26814 | 12 | — | 0400-history-search-selection.js |
| selMore | 26826 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26899 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26904 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26916 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26917 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26933 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26942 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26967 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26992 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27006 | 7 | — | 0410-memory-keys.js |
| showMemory | 27013 | 10 | — | 0410-memory-keys.js |
| memOp | 27029 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27047 | 3 | — | 0410-memory-keys.js |
| memAdd | 27052 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27118 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27123 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27140 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27150 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27156 | 5 | — | 0420-what-is-new.js |
| closeNews | 27163 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27164 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27215 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27238 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27239 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27242 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27253 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27255 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27284 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27294 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27299 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27308 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27358 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27360 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27376 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27385 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27394 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27412 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27434 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27452 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27461 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27478 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27481 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27487 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27496 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27506 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27517 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27541 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27562 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27563 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27577 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27583 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27589 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27604 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27708 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27715 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27743 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27749 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27758 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27765 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27772 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27774 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27780 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27785 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27790 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27791 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27792 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27801 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27806 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27817 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27824 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27848 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27851 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27868 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27899 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27906 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27909 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27912 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27916 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27927 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27946 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28165 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28183 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28185 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28193 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28196 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28205 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28212 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28219 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28247 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28248 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28252 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28264 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28278 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28340 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28373 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28461 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28474 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28507 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28571 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28573 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28611 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28618 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28620 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28621 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28623 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28623 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28625 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28627 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28630 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28634 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28634 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28636 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28637 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28638 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28640 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28642 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28655 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28659 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28660 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28664 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28723 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28733 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28743 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28841 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28915 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28964 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29038 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29078 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29084 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29142 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29149 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29151 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29171 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29172 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29173 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29175 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29178 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29179 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29225 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29240 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29244 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29250 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29256 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29302 | 1 | — | 0450-conversion.js |
| fuelFrom | 29303 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29306 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29325 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29327 | 5 | — | 0460-statistics-1.js |
| statNum | 29333 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29348 | 5 | — | 0460-statistics-1.js |
| statVal | 29357 | 4 | — | 0460-statistics-1.js |
| statPlain | 29369 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29380 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29392 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29404 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29417 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29424 | 4 | — | 0460-statistics-1.js |
| statMedian | 29434 | 1 | — | 0460-statistics-1.js |
| statSum | 29438 | 5 | — | 0460-statistics-1.js |
| statOne | 29444 | 17 | — | 0460-statistics-1.js |
| allSame | 29464 | 1 | — | 0460-statistics-1.js |
| statLine | 29467 | 17 | — | 0460-statistics-1.js |
| statR2 | 29486 | 10 | — | 0460-statistics-1.js |
| statModels | 29497 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29614 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29627 | 21 | — | 0460-statistics-1.js |
| slipKey | 29676 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29678 | 155 | — | 0460-statistics-1.js |
| importDecode | 29848 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29865 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29886 | 7 | — | 0460-statistics-1.js |
| importParse | 29894 | 33 | — | 0460-statistics-1.js |
| importFailText | 29927 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29938 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29953 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30028 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30052 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30058 | 2 | — | 0460-statistics-1.js |
| noteWord | 30062 | 1 | — | 0460-statistics-1.js |
| noteUses | 30064 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30078 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30752 | 9 | — | 0460-statistics-1.js |
| DISTS | 30762 | 7 | — | 0460-statistics-1.js |
| distCheck | 30771 | 7 | — | 0460-statistics-1.js |
| distPdf | 30779 | 14 | — | 0460-statistics-1.js |
| distMoments | 30814 | 7 | — | 0470-statistics-2.js |
| distRange | 30821 | 8 | — | 0470-statistics-2.js |
| distExpr | 30835 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30852 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30895 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30923 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30939 | 8 | — | 0470-statistics-2.js |
| tickNum | 30947 | 1 | — | 0470-statistics-2.js |
| binStep | 30951 | 10 | — | 0470-statistics-2.js |
| statPoly | 30962 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30983 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30985 | 1 | — | 0470-statistics-2.js |
| statsNow | 30991 | 1 | — | 0470-statistics-2.js |
| statsWith | 30998 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31010 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31033 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31047 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31785 | 5 | — | 0470-statistics-2.js |
| convertPane | 31792 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31799 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32211 | 1 | — | 0480-tools-1.js |
| toolMatches | 32212 | 6 | — | 0480-tools-1.js |
| toolTexts | 32223 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32236 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32245 | 4 | — | 0480-tools-1.js |
| toolMoment | 32254 | 1 | — | 0480-tools-1.js |
| toolCopy | 32255 | 1 | — | 0480-tools-1.js |
| toolKeep | 32256 | 1 | — | 0480-tools-1.js |
| toolMemo | 32258 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32259 | 1 | — | 0480-tools-1.js |
| itApi | 32260 | 8 | — | 0480-tools-1.js |
| loadCAD | 32269 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32275 | 4 | — | 0480-tools-1.js |
| cadApi | 32279 | 12 | — | 0480-tools-1.js |
| openCAD | 32291 | 4 | — | 0480-tools-1.js |
| pickCad | 32297 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32322 | 8 | — | 0480-tools-1.js |
| cadArrived | 32330 | 26 | — | 0480-tools-1.js |
| loadAR | 32357 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32360 | 4 | — | 0480-tools-1.js |
| arApi | 32366 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32373 | 3 | — | 0480-tools-1.js |
| loadTech | 32379 | 4 | — | 0480-tools-1.js |
| jsonOf | 32383 | 1 | — | 0480-tools-1.js |
| techApi | 32384 | 23 | — | 0480-tools-1.js |
| openTech | 32407 | 3 | — | 0480-tools-1.js |
| addToolLine | 32412 | 14 | histPinned | 0480-tools-1.js |
| openToolLine | 32427 | 1 | — | 0480-tools-1.js |
| itKindOf | 32432 | 15 | — | 0480-tools-1.js |
| itWork | 32447 | 4 | — | 0480-tools-1.js |
| itPreview | 32452 | 8 | — | 0480-tools-1.js |
| itCommit | 32461 | 11 | — | 0480-tools-1.js |
| updateItBand | 32475 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32491 | 3 | — | 0480-tools-1.js |
| useTool | 32494 | 11 | — | 0480-tools-1.js |
| toolRow | 32505 | 5 | — | 0480-tools-1.js |
| openTools | 32510 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32576 | 2 | — | 0480-tools-1.js |
| PV | 32579 | 23 | — | 0480-tools-1.js |
| PHYS | 32604 | 144 | — | 0480-tools-1.js |
| sigDigits | 32749 | 8 | — | 0480-tools-1.js |
| sigRound | 32759 | 13 | — | 0480-tools-1.js |
| unitShow | 32773 | 1 | — | 0480-tools-1.js |
| supNum | 32774 | 1 | — | 0480-tools-1.js |
| unitDim | 32777 | 8 | — | 0480-tools-1.js |
| closedExpr | 32788 | 1 | — | 0480-tools-1.js |
| physValue | 32789 | 15 | — | 0480-tools-1.js |
| physParse | 32805 | 6 | — | 0480-tools-1.js |
| physSolve | 32812 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32853 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33048 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33049 | 1 | — | 0480-tools-1.js |
| prRng | 33052 | 5 | — | 0480-tools-1.js |
| prGcd | 33057 | 1 | — | 0480-tools-1.js |
| prQ | 33058 | 1 | — | 0480-tools-1.js |
| prQtext | 33059 | 1 | — | 0480-tools-1.js |
| prPoly | 33062 | 9 | — | 0480-tools-1.js |
| prMake | 33072 | 75 | — | 0480-tools-1.js |
| prSteps | 33148 | 1 | — | 0480-tools-1.js |
| prAsk | 33149 | 6 | — | 0480-tools-1.js |
| prAnswer | 33156 | 8 | — | 0480-tools-1.js |
| prParts | 33165 | 7 | — | 0480-tools-1.js |
| prJudge | 33173 | 23 | — | 0480-tools-1.js |
| prHint | 33197 | 11 | — | 0480-tools-1.js |
| prRedo | 33208 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33209 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33210 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33214 | 2 | — | 0480-tools-1.js |
| prIsIT | 33216 | 1 | — | 0480-tools-1.js |
| prSub | 33217 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33218 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33219 | 76 | — | 0480-tools-1.js |
| prAskIT | 33295 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33321 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33333 | 18 | — | 0480-tools-1.js |
| prHintIT | 33352 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33380 | 32 | — | 0480-tools-1.js |
| itGoName | 33528 | 6 | — | 0490-tools-2.js |
| itGo | 33534 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33539 | 23 | — | 0490-tools-2.js |
| openITIndex | 33562 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33576 | 13 | — | 0490-tools-2.js |
| prPrint | 33589 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33599 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33709 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33793 | 1 | — | 0490-tools-2.js |
| cardOf | 33802 | 1 | — | 0490-tools-2.js |
| levelName | 33803 | 1 | — | 0490-tools-2.js |
| openLearn | 33804 | 30 | — | 0490-tools-2.js |
| cardGraph | 33835 | 34 | — | 0490-tools-2.js |
| cardExample | 33873 | 18 | — | 0490-tools-2.js |
| cardSection | 33891 | 1 | — | 0490-tools-2.js |
| symLearned | 33908 | 1 | — | 0490-tools-2.js |
| symDictInto | 33909 | 26 | — | 0490-tools-2.js |
| symExample | 33939 | 7 | — | 0490-tools-2.js |
| symSlider | 33947 | 25 | — | 0490-tools-2.js |
| openSymCard | 33973 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34000 | 33 | — | 0490-tools-2.js |
| openCard | 34034 | 34 | — | 0490-tools-2.js |
| autoArgs | 34069 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34079 | 27 | — | 0490-tools-2.js |
| keyWhere | 34110 | 8 | — | 0490-tools-2.js |
| howShown | 34118 | 1 | — | 0490-tools-2.js |
| howGo | 34119 | 1 | — | 0490-tools-2.js |
| howRow | 34120 | 9 | — | 0490-tools-2.js |
| cardForLine | 34130 | 24 | — | 0490-tools-2.js |
| cardKeys | 34155 | 1 | — | 0490-tools-2.js |
| cardHow | 34160 | 7 | — | 0490-tools-2.js |
| lsE | 34168 | 1 | — | 0490-tools-2.js |
| lsS | 34169 | 1 | — | 0490-tools-2.js |
| ownText | 34171 | 1 | — | 0490-tools-2.js |
| lessonFill | 34182 | 10 | — | 0490-tools-2.js |
| prHow | 34194 | 1 | — | 0490-tools-2.js |
| unitSheet | 34197 | 10 | — | 0490-tools-2.js |
| newestLine | 34210 | 1 | — | 0490-tools-2.js |
| openToolId | 34211 | 1 | — | 0490-tools-2.js |
| open3dTry | 34212 | 7 | — | 0490-tools-2.js |
| needLine | 34219 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34220 | 36 | — | 0490-tools-2.js |
| openAppCard | 34256 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34275 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34280 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34288 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34300 | 8 | — | 0500-lists.js |
| openLists | 34308 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34318 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34385 | 2 | — | 0510-result-actions.js |
| copyActs | 34387 | 1 | — | 0510-result-actions.js |
| valueSheet | 34388 | 6 | — | 0510-result-actions.js |
| resultSheet | 34402 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34415 | 7 | — | 0510-result-actions.js |
| keepResult | 34429 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34603 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34811 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34851 | 1 | — | 0520-settings.js |
| updateChips | 34852 | 14 | — | 0520-settings.js |
| fitBar | 34874 | 6 | — | 0520-settings.js |
| fitEntry | 34894 | 12 | — | 0520-settings.js |
| fieldInSight | 34907 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34917 | 10 | — | 0520-settings.js |
| precisionOther | 34928 | 6 | — | 0520-settings.js |
| precisionSheet | 34934 | 8 | — | 0520-settings.js |
| cycle | 34942 | 7 | — | 0520-settings.js |
| quickNow | 34956 | 1 | — | 0520-settings.js |
| quickSheet | 34957 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 34979 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35001 | 5 | — | 0530-about.js |
| shareApp | 35007 | 6 | — | 0530-about.js |
| sendFeedback | 35015 | 9 | — | 0530-about.js |
| openAbout | 35024 | 51 | — | 0530-about.js |
| loadLicenses | 35076 | 10 | — | 0530-about.js |
| openLicenses | 35086 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35116 | 1 | — | 0540-pro.js |
| proPrompt | 35122 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35159 | 5 | — | 0540-pro.js |
| openTerms | 35167 | 1 | — | 0540-pro.js |
| cautionLine | 35173 | 4 | — | 0540-pro.js |
| joinSentences | 35178 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35183 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35195 | 1 | — | 0540-pro.js |
| PRO_LINE | 35197 | 24 | — | 0540-pro.js |
| PRO_INFO | 35222 | 32 | — | 0540-pro.js |
| proFeatures | 35258 | 7 | — | 0540-pro.js |
| proIco | 35288 | 6 | — | 0540-pro.js |
| freeFeatures | 35295 | 6 | — | 0540-pro.js |
| openPro | 35301 | 7 | — | 0540-pro.js |
| proStrip | 35312 | 18 | — | 0540-pro.js |
| fillPro | 35330 | 78 | — | 0540-pro.js |
| buyPro | 35408 | 4 | — | 0540-pro.js |
| restorePro | 35412 | 5 | — | 0540-pro.js |
| proChanged | 35418 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35434 | 30 | — | 0550-export.js |
| plainNumber | 35469 | 4 | — | 0550-export.js |
| clearHistImport | 35481 | 4 | histImport | 0550-export.js |
| importHistory | 35485 | 6 | histImport | 0550-export.js |
| csvContext | 35506 | 6 | — | 0550-export.js |
| readContext | 35512 | 13 | — | 0550-export.js |
| mapSnapshot | 35525 | 1 | — | 0550-export.js |
| fitFormOk | 35530 | 1 | — | 0550-export.js |
| histArith | 35531 | 1 | — | 0550-export.js |
| histValueOk | 35532 | 1 | — | 0550-export.js |
| saysExact | 35535 | 1 | — | 0550-export.js |
| keptValueOk | 35536 | 1 | — | 0550-export.js |
| histDec | 35544 | 1 | — | 0550-export.js |
| histKindCell | 35552 | 1 | — | 0550-export.js |
| histValueCell | 35560 | 1 | — | 0550-export.js |
| histSolFits | 35563 | 9 | — | 0550-export.js |
| histValueFits | 35575 | 21 | — | 0550-export.js |
| histToolFromFile | 35600 | 15 | — | 0550-export.js |
| exprForm | 35619 | 1 | — | 0550-export.js |
| histKeyExpr | 35620 | 1 | — | 0550-export.js |
| histFromComma | 35622 | 7 | — | 0550-export.js |
| histFromFile | 35633 | 6 | — | 0550-export.js |
| histExprFromFile | 35642 | 4 | — | 0550-export.js |
| histMinute | 35648 | 1 | — | 0550-export.js |
| histFileSame | 35661 | 23 | — | 0550-export.js |
| histAnswerKey | 35687 | 6 | — | 0550-export.js |
| histSameLine | 35696 | 2 | — | 0550-export.js |
| renumberRead | 35702 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35717 | 6 | — | 0550-export.js |
| parseHistoryFile | 35724 | 94 | — | 0550-export.js |
| histCsvKey | 35843 | 1 | — | 0550-export.js |
| readHistoryFile | 35852 | 85 | histPinned | 0550-export.js |
| historyFileText | 35941 | 1 | — | 0550-export.js |
| exportHistory | 35944 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35975 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35980 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35988 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35998 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36004 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36013 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36031 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36061 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36084 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36091 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36126 | 7 | — | 0570-back-pause.js |
| resetKeys | 36137 | 5 | — | 0570-back-pause.js |
| resetSheet | 36142 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36167 | 12 | — | 0570-back-pause.js |
| undoReady | 36181 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36185 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36187 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36190 | 7 | — | 0570-back-pause.js |
| resetAll | 36197 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36227 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36236 | 23 | — | 0570-back-pause.js |
| defsOf | 36259 | 1 | — | 0570-back-pause.js |
| namesGone | 36261 | 10 | — | 0570-back-pause.js |
| putBackLater | 36274 | 7 | — | 0570-back-pause.js |
| lostSheet | 36283 | 10 | — | 0570-back-pause.js |
| resetUndo | 36293 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36354 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36363 | 4 | — | 0570-back-pause.js |
| plainObj | 36367 | 1 | — | 0570-back-pause.js |
| keptInner | 36369 | 1 | — | 0570-back-pause.js |
| nameOk | 36371 | 1 | — | 0570-back-pause.js |
| textOk | 36372 | 1 | — | 0570-back-pause.js |
| defVarOk | 36373 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36374 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36377 | 2 | — | 0570-back-pause.js |
| backupValue | 36380 | 57 | — | 0570-back-pause.js |
| backupCheck | 36440 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36489 | 4 | — | 0570-back-pause.js |
| utf8Size | 36514 | 10 | — | 0570-back-pause.js |
| megabytes | 36524 | 1 | — | 0570-back-pause.js |
| groupedInt | 36525 | 1 | — | 0570-back-pause.js |
| backupOver | 36527 | 35 | — | 0570-back-pause.js |
| backupData | 36563 | 24 | — | 0570-back-pause.js |
| backupExport | 36587 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36624 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36638 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36656 | 13 | — | 0570-back-pause.js |
| backupArrived | 36670 | 7 | — | 0570-back-pause.js |
| backupSheet | 36678 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36708 | 1 | — | 0570-back-pause.js |
| defineEach | 36710 | 13 | — | 0570-back-pause.js |
| backupApply | 36723 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36774 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36775 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36808 | 3 | — | 0580-boot.js |
| activeSkin | 36811 | 1 | — | 0580-boot.js |
| skinFace | 36813 | 6 | — | 0580-boot.js |
| openSettingAt | 36820 | 8 | — | 0580-boot.js |
| openThemes | 36829 | 5 | — | 0580-boot.js |
| closeSkinTip | 36839 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36840 | 21 | skinTip | 0580-boot.js |
| tellBars | 36864 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36874 | 7 | — | 0580-boot.js |
| addKeyHint | 36882 | 4 | — | 0580-boot.js |
| syncKeyHints | 36886 | 6 | — | 0580-boot.js |
| fitKeyHints | 36894 | 13 | — | 0580-boot.js |
| applyTheme | 36908 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36939 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36963 | 20 | — | 0580-boot.js |
| chooseLanguage | 36986 | 5 | — | 0580-boot.js |
| langAutoLabel | 36992 | 5 | — | 0580-boot.js |
| langAutoNote | 36997 | 1 | — | 0580-boot.js |
| setLanguage | 36998 | 25 | — | 0580-boot.js |
| boot | 37047 | 29 | — | 0580-boot.js |
| startupMark | 37081 | 8 | — | 0580-boot.js |
| startEngine | 37089 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
