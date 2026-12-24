# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,149、ページの関数の一番上の関数 1,665、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23159 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31061 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30092 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24546 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5190 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22903 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25984 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27960 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13708 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34617 | 208 | settings | 0520-settings.js |
| buildConverter | 31813 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| curveSolidShape | 16635 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25198 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21989 | 195 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9041 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 32867 | 187 | tools | 0480-tools-1.js |
| build3d | 19304 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20982 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20073 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16858 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21781 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11415 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29692 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26337 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32618 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16378 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17421 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4663 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16130 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14410 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11583 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1795 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2785 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28194 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1639 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10774 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1802 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2290 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2526 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26509 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8164 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2750 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26637 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29965 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1799 | 50 | 2 | keepLine, releaseKept |
| histSel | 1777 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1804 | 7 | 2 | liveCell, liveCellOff |
| page | 2086 | 7 | 2 | setPage, settingsChanged |
| sugData | 12532 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1779 | 5 | 2 | memAdd, memOp |
| backupTip | 36777 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1777 | 4 | 2 | closeNews, showNews |
| fromBand | 1805 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5154 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5154 | 3 | 2 | commit, commitWork |
| skinTip | 36842 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1777 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1804 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1875 | 2 | 2 | autoFold, foldKeys |
| refitT | 808 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 889 | 1 | 2 | openSettings, saveSettings |
| livePending | 1803 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5154 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11966 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12532 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35481 | 1 | 2 | clearHistImport, importHistory |
| S | 857 | 81 | 1 | openSettings |
| NF | 928 | 44 | 1 | applyNumFmt |
| commaMode | 928 | 34 | 1 | applyNumFmt |
| engineReady | 3437 | 11 | 1 | startEngine |
| ansNos | 1657 | 10 | 1 | setAnsNos |
| PRO | 1203 | 6 | 1 | proChanged |
| keysFolded | 2334 | 6 | 1 | foldKeys |
| dualKeys | 2290 | 5 | 1 | applyDualKeys |
| histTouching | 1818 | 4 | 1 | histTouchEnd |
| rpnKeys | 2245 | 4 | 1 | buildKeypad |
| digitsSeen | 27398 | 4 | 1 | digitsMark |
| histReveal | 1808 | 3 | 1 | revealHistLine |
| pinch | 1935 | 3 | 1 | bindPinch |
| engineName | 34994 | 3 | 1 | startEngine |
| ansFromPage | 569 | 2 | 1 | setAnsFromPage |
| liveRes | 1803 | 2 | 1 | showPreview |
| progEl | 2462 | 2 | 1 | progBand |
| previewTimer | 3437 | 2 | 1 | exprChanged |
| busyTimer | 5154 | 2 | 1 | commitWork |
| flashTimer | 5477 | 2 | 1 | flashRecorded |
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
| nfOpts | 2786 | 1 | — | 0080-elements-1.js |
| tgt | 2790 | 1 | — | 0080-elements-1.js |
| boxed | 2790 | 1 | — | 0080-elements-1.js |
| targetChanged | 2791 | 1 | — | 0080-elements-1.js |
| boxSelected | 2793 | 1 | — | 0080-elements-1.js |
| insert | 2794 | 32 | — | 0080-elements-1.js |
| naturalKey | 2831 | 17 | — | 0080-elements-1.js |
| naturalMove | 2850 | 11 | — | 0080-elements-1.js |
| mlOn | 2869 | 1 | — | 0080-elements-1.js |
| mlSetup | 2880 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2911 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2913 | 1 | — | 0080-elements-1.js |
| mlFromField | 2917 | 22 | — | 0080-elements-1.js |
| mlPlain | 2939 | 6 | — | 0080-elements-1.js |
| mlChanged | 2947 | 9 | — | 0080-elements-1.js |
| mlText | 2956 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2957 | 2 | — | 0080-elements-1.js |
| mlWords | 2960 | 5 | — | 0080-elements-1.js |
| mlInsert | 2966 | 10 | — | 0080-elements-1.js |
| mlAction | 2977 | 8 | — | 0080-elements-1.js |
| action | 2985 | 92 | — | 0080-elements-1.js |
| toggleKeyboard | 3078 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3197 | 14 | — | 0080-elements-1.js |
| autosize | 3211 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3233 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3240 | 15 | — | 0080-elements-1.js |
| revealX | 3255 | 15 | — | 0080-elements-1.js |
| focusExpr | 3270 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3288 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3330 | 1 | — | 0086-key-modes.js |
| kmParen | 3332 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3338 | 5 | — | 0086-key-modes.js |
| kmBuild | 3343 | 11 | — | 0086-key-modes.js |
| kmTitle | 3354 | 1 | — | 0086-key-modes.js |
| kmChoose | 3355 | 5 | — | 0086-key-modes.js |
| kmSet | 3360 | 4 | — | 0086-key-modes.js |
| kmSync | 3365 | 22 | — | 0086-key-modes.js |
| kmLeave | 3388 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3392 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3410 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3421 | 6 | — | 0090-elements-2.js |
| normalizeField | 3427 | 7 | — | 0090-elements-2.js |
| noteField | 3444 | 9 | — | 0090-elements-2.js |
| stepField | 3453 | 13 | — | 0090-elements-2.js |
| syncTyping | 3468 | 1 | — | 0090-elements-2.js |
| exprChanged | 3469 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3490 | 1 | — | 0090-elements-2.js |
| asRead | 3491 | 1 | — | 0090-elements-2.js |
| treeProblem | 3493 | 17 | — | 0090-elements-2.js |
| isOpen | 3511 | 1 | — | 0090-elements-2.js |
| updateMathView | 3515 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3545 | 9 | — | 0090-elements-2.js |
| mathMarks | 3557 | 9 | — | 0090-elements-2.js |
| naturalSource | 3569 | 8 | — | 0090-elements-2.js |
| revealAt | 3577 | 10 | — | 0090-elements-2.js |
| revealIn | 3588 | 5 | — | 0090-elements-2.js |
| inputNotes | 3625 | 75 | — | 0090-elements-2.js |
| withNotes | 3702 | 10 | — | 0090-elements-2.js |
| previewFor | 3714 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3739 | 9 | — | 0090-elements-2.js |
| previewRefs | 3751 | 9 | — | 0090-elements-2.js |
| runPreview | 3760 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3797 | 16 | — | 0090-elements-2.js |
| shownText | 3814 | 6 | — | 0090-elements-2.js |
| displayResult | 3820 | 6 | — | 0090-elements-2.js |
| copyResultText | 3828 | 5 | — | 0090-elements-2.js |
| latexOf | 3836 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3870 | 20 | — | 0090-elements-2.js |
| ungroupText | 3892 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3898 | 4 | — | 0090-elements-2.js |
| resultText | 3902 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3913 | 40 | — | 0090-elements-2.js |
| supText | 3966 | 1 | — | 0090-elements-2.js |
| topApprox | 3968 | 13 | — | 0090-elements-2.js |
| resultLines | 3982 | 7 | — | 0090-elements-2.js |
| hasUnits | 3990 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3996 | 7 | — | 0090-elements-2.js |
| numberNodes | 4006 | 41 | — | 0090-elements-2.js |
| plainInto | 4048 | 14 | — | 0090-elements-2.js |
| groupText | 4068 | 14 | — | 0090-elements-2.js |
| mathWords | 4086 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4150 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4181 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4218 | 7 | — | 0090-elements-2.js |
| showResult | 4225 | 20 | — | 0090-elements-2.js |
| showReply | 4245 | 1 | — | 0090-elements-2.js |
| fitLines | 4248 | 33 | — | 0090-elements-2.js |
| isMathWord | 4284 | 1 | — | 0090-elements-2.js |
| mathResult | 4287 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4427 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4428 | 6 | — | 0090-elements-2.js |
| localMessage | 4434 | 13 | — | 0090-elements-2.js |
| sayable | 4455 | 1 | — | 0090-elements-2.js |
| POLE | 4456 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4457 | 1 | — | 0090-elements-2.js |
| typedCall | 4459 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4463 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4474 | 1 | — | 0100-giac-1.js |
| casKind | 4478 | 4 | — | 0100-giac-1.js |
| lateReply | 4482 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4484 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4495 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4496 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4506 | 7 | — | 0100-giac-1.js |
| casHint | 4514 | 13 | — | 0100-giac-1.js |
| casLoad | 4530 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4534 | 9 | — | 0100-giac-1.js |
| casFailText | 4545 | 1 | — | 0100-giac-1.js |
| casPlain | 4552 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4553 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4558 | 6 | — | 0100-giac-1.js |
| casChecks | 4567 | 1 | — | 0100-giac-1.js |
| casSame | 4568 | 1 | — | 0100-giac-1.js |
| casClose | 4568 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4569 | 1 | — | 0100-giac-1.js |
| casCheck | 4569 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4576 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4606 | 21 | — | 0100-giac-1.js |
| casAngled | 4632 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4638 | 12 | — | 0100-giac-1.js |
| casSigned | 4653 | 9 | — | 0100-giac-1.js |
| casTry | 4663 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4809 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4832 | 64 | — | 0100-giac-1.js |
| whyNone | 4897 | 6 | — | 0100-giac-1.js |
| topArgs | 4904 | 10 | — | 0100-giac-1.js |
| orderNote | 4916 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4919 | 1 | — | 0100-giac-1.js |
| engineForm | 4920 | 1 | — | 0100-giac-1.js |
| exactAgain | 4931 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4942 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4980 | 15 | — | 0100-giac-1.js |
| quantityName | 4995 | 1 | — | 0100-giac-1.js |
| dimText | 4997 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5009 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5014 | 25 | — | 0100-giac-1.js |
| showPreview | 5047 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5059 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5060 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5061 | 36 | — | 0100-giac-1.js |
| inchHint | 5100 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5111 | 1 | — | 0100-giac-1.js |
| symbolNote | 5114 | 21 | — | 0100-giac-1.js |
| inchNote | 5135 | 11 | — | 0100-giac-1.js |
| cutMessage | 5147 | 6 | — | 0100-giac-1.js |
| commit | 5171 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5187 | 3 | — | 0100-giac-1.js |
| commitWork | 5190 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5471 | 1 | — | 0100-giac-1.js |
| keptStale | 5472 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5474 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5478 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5485 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5531 | 19 | — | 0100-giac-1.js |
| releaseKept | 5552 | 31 | kept | 0100-giac-1.js |
| keptCut | 5589 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5640 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5665 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5675 | 16 | — | 0100-giac-1.js |
| definitionMade | 5691 | 24 | — | 0100-giac-1.js |
| setInput | 5715 | 12 | — | 0100-giac-1.js |
| hasAns | 5733 | 1 | — | 0110-giac-2.js |
| ansResolved | 5734 | 14 | — | 0110-giac-2.js |
| ansAgain | 5753 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5777 | 7 | — | 0110-giac-2.js |
| announce | 5809 | 7 | — | 0110-giac-2.js |
| formBoxes | 5842 | 1 | — | 0110-giac-2.js |
| cfRow | 5844 | 1 | — | 0110-giac-2.js |
| cfCol | 5845 | 1 | — | 0110-giac-2.js |
| cfOp | 5846 | 1 | — | 0110-giac-2.js |
| cfBig | 5847 | 1 | — | 0110-giac-2.js |
| cfT | 5848 | 1 | — | 0110-giac-2.js |
| cfLbl | 5849 | 1 | — | 0110-giac-2.js |
| textWidth | 5949 | 1 | — | 0110-giac-2.js |
| cfTeX | 5951 | 1 | — | 0110-giac-2.js |
| renderTeX | 5952 | 4 | — | 0110-giac-2.js |
| scanBox | 5960 | 11 | — | 0110-giac-2.js |
| boxText | 5972 | 5 | — | 0110-giac-2.js |
| asUnknown | 5980 | 5 | — | 0110-giac-2.js |
| formUnknown | 5988 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5990 | 9 | — | 0110-giac-2.js |
| formVar | 6000 | 5 | — | 0110-giac-2.js |
| formValue | 6005 | 10 | — | 0110-giac-2.js |
| eqNames | 6016 | 4 | — | 0110-giac-2.js |
| countEq | 6020 | 1 | — | 0110-giac-2.js |
| formProblems | 6022 | 36 | — | 0110-giac-2.js |
| formMissing | 6059 | 9 | — | 0110-giac-2.js |
| openForm | 6069 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6192 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6254 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6278 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6328 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6332 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6367 | 7 | — | 0110-giac-2.js |
| showCellPos | 6374 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6379 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6408 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6418 | 1 | — | 0110-giac-2.js |
| buildEquations | 6419 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6453 | 2 | — | 0110-giac-2.js |
| removeEquation | 6455 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6466 | 6 | — | 0110-giac-2.js |
| eqSide | 6473 | 5 | — | 0110-giac-2.js |
| solveExpr | 6478 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6492 | 4 | — | 0110-giac-2.js |
| closeForm | 6496 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6508 | 4 | — | 0110-giac-2.js |
| focusBox | 6515 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6524 | 11 | — | 0110-giac-2.js |
| formEnter | 6538 | 17 | — | 0110-giac-2.js |
| formChanged | 6555 | 68 | — | 0110-giac-2.js |
| revealResult | 6627 | 14 | — | 0110-giac-2.js |
| formInsert | 6642 | 17 | — | 0110-giac-2.js |
| formCalculate | 6659 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6692 | 8 | — | 0110-giac-2.js |
| formRestore | 6700 | 8 | — | 0110-giac-2.js |
| formRemember | 6709 | 19 | — | 0110-giac-2.js |
| keepDraft | 6731 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6736 | 5 | — | 0110-giac-2.js |
| formStep | 6742 | 14 | — | 0110-giac-2.js |
| formClear | 6756 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6767 | 23 | — | 0110-giac-2.js |
| matrixCells | 6791 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6801 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6814 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6831 | 11 | — | 0110-giac-2.js |
| pasteValue | 6844 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6852 | 10 | — | 0110-giac-2.js |
| pastedValues | 6863 | 12 | — | 0110-giac-2.js |
| pasteText | 6877 | 6 | — | 0110-giac-2.js |
| clipApi | 6886 | 1 | — | 0110-giac-2.js |
| clipShow | 6889 | 4 | — | 0110-giac-2.js |
| clipLook | 6893 | 8 | — | 0110-giac-2.js |
| clipPaste | 6901 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6914 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6981 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6990 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7019 | 27 | — | 0110-giac-2.js |
| parseBlock | 7046 | 17 | — | 0110-giac-2.js |
| formPaste | 7063 | 42 | — | 0110-giac-2.js |
| splitTop | 7107 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7118 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7161 | 9 | — | 0110-giac-2.js |
| hasX | 7176 | 1 | — | 0110-giac-2.js |
| r6 | 7177 | 1 | — | 0110-giac-2.js |
| eqVars | 7178 | 4 | — | 0110-giac-2.js |
| formGraphable | 7182 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7202 | 12 | — | 0110-giac-2.js |
| around | 7214 | 1 | — | 0110-giac-2.js |
| pairText | 7215 | 1 | — | 0110-giac-2.js |
| formGraph | 7216 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7300 | 11 | — | 0120-giac-3.js |
| plotSystem | 7312 | 15 | — | 0120-giac-3.js |
| matrixRows | 7338 | 15 | — | 0120-giac-3.js |
| graphRoute | 7353 | 39 | — | 0120-giac-3.js |
| graphOf | 7392 | 23 | — | 0120-giac-3.js |
| graphLabel | 7416 | 2 | — | 0120-giac-3.js |
| plottable | 7423 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7432 | 1 | — | 0120-giac-3.js |
| beforeClose | 7434 | 4 | — | 0120-giac-3.js |
| selectBox | 7440 | 17 | — | 0120-giac-3.js |
| firstPart | 7459 | 1 | — | 0120-giac-3.js |
| referenceParts | 7473 | 1 | — | 0120-giac-3.js |
| referenceText | 7474 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7475 | 1 | — | 0120-giac-3.js |
| lineRefs | 7477 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7478 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7505 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7526 | 22 | — | 0120-giac-3.js |
| putAns | 7552 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7563 | 1 | — | 0120-giac-3.js |
| isOwnName | 7574 | 1 | — | 0120-giac-3.js |
| ansApart | 7575 | 1 | — | 0120-giac-3.js |
| ansFixed | 7576 | 12 | — | 0120-giac-3.js |
| ansNot | 7588 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7602 | 1 | — | 0120-giac-3.js |
| hasConstant | 7633 | 4 | — | 0120-giac-3.js |
| rowValue | 7638 | 9 | — | 0120-giac-3.js |
| insertText | 7650 | 1 | — | 0120-giac-3.js |
| wrapValue | 7651 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7654 | 7 | — | 0120-giac-3.js |
| roundHowText | 7662 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7668 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7674 | 1 | — | 0120-giac-3.js |
| sureZeros | 7679 | 5 | — | 0120-giac-3.js |
| farFrom | 7685 | 8 | — | 0120-giac-3.js |
| halfUlp | 7694 | 1 | — | 0120-giac-3.js |
| keptValue | 7702 | 8 | — | 0120-giac-3.js |
| applyUnc | 7712 | 1 | — | 0120-giac-3.js |
| settlePM | 7717 | 1 | — | 0120-giac-3.js |
| settleUnc | 7722 | 23 | — | 0120-giac-3.js |
| pmRight | 7762 | 1 | — | 0120-giac-3.js |
| lossKind | 7763 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7778 | 1 | — | 0120-giac-3.js |
| lossFound | 7782 | 18 | — | 0120-giac-3.js |
| settleLoss | 7802 | 35 | — | 0120-giac-3.js |
| lossPreview | 7839 | 6 | — | 0120-giac-3.js |
| decParts | 7847 | 1 | — | 0120-giac-3.js |
| sigDigits | 7849 | 1 | — | 0120-giac-3.js |
| roundSig | 7851 | 1 | — | 0120-giac-3.js |
| decAgree | 7853 | 1 | — | 0120-giac-3.js |
| curPrecision | 7855 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7859 | 1 | — | 0120-giac-3.js |
| ansBack | 7875 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7893 | 1 | — | 0120-giac-3.js |
| bigGet | 7899 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7902 | 1 | — | 0120-giac-3.js |
| bigTried | 7903 | 1 | — | 0120-giac-3.js |
| hpGet | 7904 | 1 | — | 0120-giac-3.js |
| selUnc | 7908 | 5 | — | 0120-giac-3.js |
| lineUsable | 7914 | 1 | — | 0120-giac-3.js |
| refApprox | 7916 | 7 | — | 0120-giac-3.js |
| refineRefs | 7927 | 36 | — | 0120-giac-3.js |
| askExact | 7969 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7977 | 10 | — | 0120-giac-3.js |
| knowSure | 7989 | 26 | — | 0120-giac-3.js |
| sureRefs | 8016 | 6 | — | 0120-giac-3.js |
| lineAgain | 8027 | 1 | — | 0120-giac-3.js |
| ungrouped | 8028 | 1 | — | 0120-giac-3.js |
| bigExact | 8029 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8070 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8082 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8088 | 4 | — | 0120-giac-3.js |
| insertResult | 8093 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8131 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8140 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8142 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8148 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8149 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8157 | 1 | — | 0120-giac-3.js |
| renderHistory | 8165 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8204 | 4 | — | 0120-giac-3.js |
| drawOlder | 8208 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8223 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8227 | 12 | — | 0120-giac-3.js |
| historyItem | 8240 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8303 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8329 | 16 | — | 0120-giac-3.js |
| oneItems | 8351 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8352 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8353 | 11 | — | 0120-giac-3.js |
| oneLines | 8364 | 14 | — | 0120-giac-3.js |
| edgeFade | 8380 | 6 | — | 0120-giac-3.js |
| fadeSel | 8390 | 1 | — | 0120-giac-3.js |
| fadesIn | 8391 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8404 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8413 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8443 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8494 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8495 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8503 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8538 | 1 | — | 0120-giac-3.js |
| historyMenu | 8539 | 93 | — | 0120-giac-3.js |
| functionOfX | 8635 | 8 | — | 0120-giac-3.js |
| outerParens | 8644 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8663 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8722 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8732 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8742 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8755 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8759 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8771 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8773 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8786 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8789 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8809 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8815 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8816 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8823 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8853 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8854 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8858 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8876 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8994 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9041 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9230 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9292 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9324 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9345 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10459 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10473 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10476 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10482 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10483 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10500 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10504 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10505 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10517 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10527 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10589 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10629 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10758 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10800 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10807 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10808 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10820 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10821 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10822 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10823 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10829 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10855 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10863 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10929 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10971 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10980 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10989 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10998 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11008 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11022 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11038 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11043 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11055 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11056 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11058 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11061 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11067 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11080 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11081 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11083 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11090 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11108 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11119 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11124 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11138 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11154 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11161 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11169 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11170 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11219 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11221 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11265 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11283 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11291 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11312 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11313 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11326 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11342 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11376 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11390 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11397 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11398 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11410 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11415 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11575 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11585 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11603 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11612 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11633 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11639 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11660 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11666 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11676 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11691 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11723 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11728 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11767 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11797 | 4 | — | 0150-a-line-of-the.js |
| layers | 11801 | 17 | — | 0150-a-line-of-the.js |
| panel | 11820 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11865 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11938 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11946 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11967 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11972 | 14 | — | 0160-examples.js |
| runStarter | 11986 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11996 | 1 | — | 0160-examples.js |
| useExample | 12138 | 5 | — | 0160-examples.js |
| openExamples | 12143 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12177 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12217 | 7 | — | 0170-catalogs.js |
| catName | 12261 | 1 | — | 0170-catalogs.js |
| openCatalog | 12380 | 73 | — | 0170-catalogs.js |
| localName | 12458 | 6 | — | 0170-catalogs.js |
| catalogRow | 12464 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12505 | 11 | — | 0170-catalogs.js |
| useItem | 12516 | 5 | — | 0170-catalogs.js |
| unitText | 12558 | 5 | — | 0170-catalogs.js |
| loadSugData | 12563 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12570 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12598 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12614 | 15 | — | 0170-catalogs.js |
| unitsIn | 12631 | 14 | — | 0170-catalogs.js |
| unitNote | 12645 | 1 | — | 0170-catalogs.js |
| conversionChips | 12680 | 13 | — | 0170-catalogs.js |
| nameChips | 12695 | 40 | — | 0170-catalogs.js |
| unitCategory | 12736 | 4 | — | 0170-catalogs.js |
| showSuggest | 12740 | 11 | — | 0170-catalogs.js |
| applySuggest | 12752 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12773 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12815 | 62 | — | 0170-catalogs.js |
| argContext | 12883 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12901 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12937 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12965 | 1 | — | 0180-plot.js |
| topParts | 12967 | 12 | — | 0180-plot.js |
| topEquals | 12980 | 9 | — | 0180-plot.js |
| polarText | 12990 | 1 | — | 0180-plot.js |
| lineItems | 12992 | 28 | — | 0180-plot.js |
| equal2dKey | 13024 | 1 | — | 0180-plot.js |
| equal2dFor | 13025 | 9 | — | 0180-plot.js |
| plotItems | 13034 | 7 | — | 0180-plot.js |
| itemDefines | 13044 | 1 | — | 0180-plot.js |
| boxKind | 13059 | 1 | — | 0180-plot.js |
| tRange | 13061 | 1 | — | 0180-plot.js |
| sampleCurve | 13063 | 27 | — | 0180-plot.js |
| marchCells | 13092 | 48 | — | 0180-plot.js |
| gridAxis | 13140 | 1 | — | 0180-plot.js |
| computeImplicit | 13142 | 50 | — | 0180-plot.js |
| implicitWindow | 13193 | 8 | — | 0180-plot.js |
| shownExpr | 13204 | 1 | — | 0180-plot.js |
| setItems | 13205 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13245 | 1 | — | 0190-sliders.js |
| sliderLetters | 13247 | 10 | — | 0190-sliders.js |
| withSliders | 13258 | 4 | — | 0190-sliders.js |
| sliderOf | 13265 | 9 | — | 0190-sliders.js |
| sliderSet | 13274 | 5 | — | 0190-sliders.js |
| sliderValues | 13279 | 5 | — | 0190-sliders.js |
| sliderShown | 13284 | 1 | — | 0190-sliders.js |
| sliderBox | 13287 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13415 | 22 | — | 0190-sliders.js |
| sliderGif | 13439 | 39 | — | 0190-sliders.js |
| frameWithBand | 13479 | 12 | — | 0190-sliders.js |
| closedCurve | 13493 | 6 | — | 0190-sliders.js |
| selfCrossings | 13505 | 35 | — | 0190-sliders.js |
| crossesItself | 13540 | 38 | — | 0190-sliders.js |
| overlapShare | 13581 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13617 | 1 | — | 0190-sliders.js |
| curveValue | 13618 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13634 | 23 | — | 0190-sliders.js |
| computeCurves | 13657 | 12 | — | 0190-sliders.js |
| curvesBox | 13670 | 8 | — | 0190-sliders.js |
| drawCurves | 13678 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13698 | 10 | — | 0190-sliders.js |
| openPlot | 13708 | 211 | — | 0190-sliders.js |
| openPlotWith | 13927 | 30 | — | 0190-sliders.js |
| askEngine | 13962 | 4 | — | 0190-sliders.js |
| askNumber | 13971 | 4 | — | 0190-sliders.js |
| askText | 13977 | 1 | — | 0190-sliders.js |
| withoutC | 13981 | 8 | — | 0190-sliders.js |
| applyPending | 13990 | 45 | — | 0190-sliders.js |
| compute | 14035 | 98 | — | 0190-sliders.js |
| autoView | 14133 | 50 | — | 0190-sliders.js |
| ctlRoom | 14184 | 4 | — | 0190-sliders.js |
| withoutRoom | 14189 | 5 | — | 0190-sliders.js |
| gifRoom | 14195 | 5 | — | 0190-sliders.js |
| niceStep | 14200 | 6 | — | 0190-sliders.js |
| fmt | 14207 | 7 | — | 0190-sliders.js |
| gridValues | 14216 | 8 | — | 0190-sliders.js |
| viewOk | 14225 | 4 | — | 0190-sliders.js |
| draw | 14229 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14340 | 27 | — | 0190-sliders.js |
| shortValue | 14369 | 10 | — | 0190-sliders.js |
| zoom | 14379 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14410 | 134 | — | 0190-sliders.js |
| showPoint | 14544 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14570 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14618 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14619 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14624 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14640 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14644 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14645 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14660 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14689 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14699 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14720 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14772 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14776 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14777 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14779 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14783 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14794 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14805 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14815 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14841 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14857 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14878 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14885 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14892 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14911 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14929 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14931 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14944 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14971 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14973 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14978 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14991 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14999 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15001 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15021 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15044 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15050 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15057 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15076 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15107 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15119 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15132 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15134 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15139 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15145 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15146 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15148 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15149 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15156 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15167 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15195 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15263 | 62 | — | 0230-area.js |
| syncAreaBox | 15326 | 8 | — | 0230-area.js |
| setAreaOpen | 15336 | 11 | — | 0230-area.js |
| revToggled | 15349 | 11 | — | 0230-area.js |
| revFailed | 15368 | 6 | — | 0230-area.js |
| revLit | 15374 | 1 | — | 0230-area.js |
| revTo3d | 15375 | 25 | — | 0230-area.js |
| revHint | 15402 | 13 | — | 0230-area.js |
| revReady | 15417 | 7 | — | 0230-area.js |
| buildShapes | 15428 | 27 | — | 0230-area.js |
| buildShapes2d | 15455 | 1 | — | 0230-area.js |
| drawShape2d | 15458 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15470 | 23 | — | 0230-area.js |
| areaG | 15493 | 1 | — | 0230-area.js |
| areaTyped | 15497 | 1 | — | 0230-area.js |
| areaPairChanged | 15498 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15570 | 16 | — | 0230-area.js |
| findCrossings | 15590 | 35 | — | 0230-area.js |
| crossingsOver | 15628 | 12 | — | 0230-area.js |
| niceNumber | 15642 | 14 | — | 0230-area.js |
| short | 15656 | 1 | — | 0230-area.js |
| splitRoots | 15658 | 8 | — | 0230-area.js |
| computeArea | 15669 | 11 | — | 0230-area.js |
| areaNotDrawn | 15681 | 10 | — | 0230-area.js |
| areaKey | 15692 | 4 | — | 0230-area.js |
| showAreaMode | 15696 | 7 | — | 0230-area.js |
| setAreaMode | 15703 | 11 | — | 0230-area.js |
| revealArea | 15715 | 9 | — | 0230-area.js |
| computeAreaOnly | 15725 | 75 | — | 0230-area.js |
| seriesY | 15802 | 11 | — | 0230-area.js |
| drawArea | 15813 | 88 | — | 0230-area.js |
| fmtK | 15902 | 5 | — | 0230-area.js |
| revState | 15908 | 4 | — | 0230-area.js |
| revUndoable | 15912 | 12 | — | 0230-area.js |
| revRestore | 15924 | 7 | — | 0230-area.js |
| revOpen | 15932 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15951 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15952 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15954 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15959 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15971 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15974 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15989 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16023 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16030 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16038 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16059 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16069 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16073 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16128 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16130 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16268 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16295 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16378 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16524 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16556 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16569 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16585 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16586 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16588 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16600 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16613 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16620 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16624 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16635 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16841 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16858 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17023 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17041 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17044 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17068 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17088 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17095 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17120 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17133 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17199 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17312 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17347 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17360 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17390 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17412 | 1 | — | 0260-volume.js |
| shapeTo3d | 17414 | 7 | — | 0260-volume.js |
| buildVolume3d | 17421 | 143 | — | 0260-volume.js |
| volumeAuto | 17566 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17578 | 6 | — | 0260-volume.js |
| drawSphere | 17586 | 26 | — | 0260-volume.js |
| clearVolume | 17613 | 8 | — | 0260-volume.js |
| setVolumeShade | 17623 | 15 | — | 0260-volume.js |
| solidNow | 17646 | 7 | — | 0260-volume.js |
| showSolidValues | 17653 | 17 | — | 0260-volume.js |
| solidRefresh | 17671 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17676 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17683 | 30 | — | 0260-volume.js |
| volumeSetup | 17714 | 10 | — | 0260-volume.js |
| realRegion | 17734 | 10 | — | 0260-volume.js |
| findRealRegion | 17744 | 58 | — | 0260-volume.js |
| signChanges | 17803 | 9 | — | 0260-volume.js |
| polar | 17812 | 1 | — | 0260-volume.js |
| regionExpr | 17815 | 6 | — | 0260-volume.js |
| regionNumeric | 17823 | 10 | — | 0260-volume.js |
| regionDigits | 17834 | 1 | — | 0260-volume.js |
| regionExact | 17840 | 1 | — | 0260-volume.js |
| regionIntegral | 17843 | 9 | — | 0260-volume.js |
| aboutValue | 17853 | 1 | — | 0260-volume.js |
| computeVolume | 17856 | 32 | — | 0260-volume.js |
| encOffer | 17891 | 9 | — | 0260-volume.js |
| computeSurface | 17902 | 64 | — | 0260-volume.js |
| encD | 17989 | 1 | — | 0260-volume.js |
| encGrid | 17991 | 5 | — | 0260-volume.js |
| encParts | 17997 | 22 | — | 0260-volume.js |
| encEdge | 18021 | 14 | — | 0260-volume.js |
| nearSimples | 18036 | 12 | — | 0260-volume.js |
| nearSimple | 18048 | 1 | — | 0260-volume.js |
| shiftSq | 18050 | 1 | — | 0260-volume.js |
| encValues | 18052 | 1 | — | 0260-volume.js |
| encRound | 18054 | 39 | — | 0260-volume.js |
| encRect | 18095 | 33 | — | 0260-volume.js |
| encSum | 18130 | 28 | — | 0260-volume.js |
| encNumeric | 18160 | 6 | — | 0260-volume.js |
| encText | 18167 | 12 | — | 0260-volume.js |
| encExpr | 18181 | 13 | — | 0260-volume.js |
| encIntegral | 18196 | 20 | — | 0260-volume.js |
| encRegion | 18219 | 34 | — | 0260-volume.js |
| computeEnclosed | 18254 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18344 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18345 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18358 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18370 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18391 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18393 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18493 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18566 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18583 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18583 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18585 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18592 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18607 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18615 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18621 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18655 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18665 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18677 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18761 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18767 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18776 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18855 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18857 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18866 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18891 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18922 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18988 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19008 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19021 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19032 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19033 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19039 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19097 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19098 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19098 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19099 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19100 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19101 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19102 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19139 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19153 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19154 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19160 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19184 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19193 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19228 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19235 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19238 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19245 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19263 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19267 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19291 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19298 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19303 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19304 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19491 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19504 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19554 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19562 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19578 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19612 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19630 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19631 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19638 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19644 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19656 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19661 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19676 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19695 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19716 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19766 | 10 | — | 0290-3d-plot-1.js |
| labText | 19777 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19780 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19781 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19792 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19807 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19812 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19831 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19846 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19875 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19877 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19879 | 1 | — | 0290-3d-plot-1.js |
| digits | 19881 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19891 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19895 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19902 | 29 | — | 0290-3d-plot-1.js |
| digText | 19932 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19941 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19943 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19945 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19949 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19961 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20041 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20050 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20066 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20073 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20246 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20273 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20302 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20323 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20335 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20348 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20361 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20419 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20422 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20451 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20529 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20560 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20601 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20646 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20653 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20659 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20668 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20673 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20679 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20680 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20681 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20685 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20686 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20687 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20695 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20747 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20771 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20828 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20858 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20889 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20913 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20920 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20975 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20982 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21193 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21212 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21255 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21258 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21259 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21261 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21265 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21271 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21386 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21435 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21455 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21590 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21603 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21660 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21781 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21946 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21989 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22189 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22210 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22212 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22223 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22242 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22273 | 1 | — | 0310-3d-plot-3.js |
| pp | 22275 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22278 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22285 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22295 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22302 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22340 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22380 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22388 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22395 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22425 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22427 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22434 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22451 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22465 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22540 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22655 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22725 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22754 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22807 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22832 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22891 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22903 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23155 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23159 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23942 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23955 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23976 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24007 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24227 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24228 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24230 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24239 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24240 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24242 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24245 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24246 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24252 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24263 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24264 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24277 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24310 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24324 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24344 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24367 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24391 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24412 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24427 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24447 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24473 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24483 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24507 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24520 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24546 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25083 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25089 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25091 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25110 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25168 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25172 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25178 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25186 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25198 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25404 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25407 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25410 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25411 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25412 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25438 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25445 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25457 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25466 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25486 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25509 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25515 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25519 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25538 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25576 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25620 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25654 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25656 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25657 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25663 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25665 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25677 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25690 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25702 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25713 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25732 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25745 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25767 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25774 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25786 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25791 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25836 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25864 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25879 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25916 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25984 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26204 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26229 | 14 | — | 0380-user-definitions.js |
| noteNames | 26244 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26263 | 8 | — | 0380-user-definitions.js |
| noArgument | 26272 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26273 | 27 | — | 0380-user-definitions.js |
| renameDef | 26304 | 9 | — | 0380-user-definitions.js |
| defsNow | 26314 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26320 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26336 | 1 | — | 0380-user-definitions.js |
| openDefs | 26337 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26483 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26491 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26510 | 9 | — | 0390-exchange-rates.js |
| openRates | 26519 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26553 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26563 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26564 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26573 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26584 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26594 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26638 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26659 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26671 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26684 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26697 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26698 | 28 | — | 0400-history-search-selection.js |
| selKey | 26731 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26732 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26756 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26781 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26789 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26818 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26826 | 12 | — | 0400-history-search-selection.js |
| selMore | 26838 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26911 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26916 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26928 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26929 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26945 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26954 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26980 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27006 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27020 | 7 | — | 0410-memory-keys.js |
| showMemory | 27027 | 10 | — | 0410-memory-keys.js |
| memOp | 27043 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27061 | 3 | — | 0410-memory-keys.js |
| memAdd | 27066 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27132 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27137 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27154 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27164 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27170 | 5 | — | 0420-what-is-new.js |
| closeNews | 27177 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27178 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27229 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27252 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27253 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27256 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27267 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27269 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27298 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27308 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27313 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27322 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27372 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27374 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27390 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27399 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27408 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27426 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27448 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27466 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27475 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27492 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27495 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27501 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27510 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27520 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27531 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27555 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27576 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27577 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27591 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27597 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27603 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27618 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27722 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27729 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27757 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27763 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27772 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27779 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27786 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27788 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27794 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27799 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27804 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27805 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27806 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27815 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27820 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27831 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27838 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27862 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27865 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27882 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27913 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27920 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27923 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27926 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27930 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27941 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27960 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28179 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28197 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28199 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28207 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28210 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28219 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28226 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28233 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28261 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28262 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28266 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28278 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28292 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28354 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28387 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28475 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28488 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28521 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28585 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28587 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28625 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28632 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28634 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28635 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28637 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28637 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28639 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28641 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28644 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28648 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28648 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28650 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28651 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28652 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28654 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28656 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28669 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28673 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28674 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28678 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28737 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28747 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28757 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28855 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28929 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28978 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29052 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29092 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29098 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29156 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29163 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29165 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29185 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29186 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29187 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29189 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29192 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29193 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29239 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29254 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29258 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29264 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29270 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29316 | 1 | — | 0450-conversion.js |
| fuelFrom | 29317 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29320 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29339 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29341 | 5 | — | 0460-statistics-1.js |
| statNum | 29347 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29362 | 5 | — | 0460-statistics-1.js |
| statVal | 29371 | 4 | — | 0460-statistics-1.js |
| statPlain | 29383 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29394 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29406 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29418 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29431 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29438 | 4 | — | 0460-statistics-1.js |
| statMedian | 29448 | 1 | — | 0460-statistics-1.js |
| statSum | 29452 | 5 | — | 0460-statistics-1.js |
| statOne | 29458 | 17 | — | 0460-statistics-1.js |
| allSame | 29478 | 1 | — | 0460-statistics-1.js |
| statLine | 29481 | 17 | — | 0460-statistics-1.js |
| statR2 | 29500 | 10 | — | 0460-statistics-1.js |
| statModels | 29511 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29628 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29641 | 21 | — | 0460-statistics-1.js |
| slipKey | 29690 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29692 | 155 | — | 0460-statistics-1.js |
| importDecode | 29862 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29879 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29900 | 7 | — | 0460-statistics-1.js |
| importParse | 29908 | 33 | — | 0460-statistics-1.js |
| importFailText | 29941 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29952 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29967 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30042 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30066 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30072 | 2 | — | 0460-statistics-1.js |
| noteWord | 30076 | 1 | — | 0460-statistics-1.js |
| noteUses | 30078 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30092 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30766 | 9 | — | 0460-statistics-1.js |
| DISTS | 30776 | 7 | — | 0460-statistics-1.js |
| distCheck | 30785 | 7 | — | 0460-statistics-1.js |
| distPdf | 30793 | 14 | — | 0460-statistics-1.js |
| distMoments | 30828 | 7 | — | 0470-statistics-2.js |
| distRange | 30835 | 8 | — | 0470-statistics-2.js |
| distExpr | 30849 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30866 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30909 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30937 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30953 | 8 | — | 0470-statistics-2.js |
| tickNum | 30961 | 1 | — | 0470-statistics-2.js |
| binStep | 30965 | 10 | — | 0470-statistics-2.js |
| statPoly | 30976 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30997 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30999 | 1 | — | 0470-statistics-2.js |
| statsNow | 31005 | 1 | — | 0470-statistics-2.js |
| statsWith | 31012 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31024 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31047 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31061 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31799 | 5 | — | 0470-statistics-2.js |
| convertPane | 31806 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31813 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32225 | 1 | — | 0480-tools-1.js |
| toolMatches | 32226 | 6 | — | 0480-tools-1.js |
| toolTexts | 32237 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32250 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32259 | 4 | — | 0480-tools-1.js |
| toolMoment | 32268 | 1 | — | 0480-tools-1.js |
| toolCopy | 32269 | 1 | — | 0480-tools-1.js |
| toolKeep | 32270 | 1 | — | 0480-tools-1.js |
| toolMemo | 32272 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32273 | 1 | — | 0480-tools-1.js |
| itApi | 32274 | 8 | — | 0480-tools-1.js |
| loadCAD | 32283 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32289 | 4 | — | 0480-tools-1.js |
| cadApi | 32293 | 12 | — | 0480-tools-1.js |
| openCAD | 32305 | 4 | — | 0480-tools-1.js |
| pickCad | 32311 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32336 | 8 | — | 0480-tools-1.js |
| cadArrived | 32344 | 26 | — | 0480-tools-1.js |
| loadAR | 32371 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32374 | 4 | — | 0480-tools-1.js |
| arApi | 32380 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32387 | 3 | — | 0480-tools-1.js |
| loadTech | 32393 | 4 | — | 0480-tools-1.js |
| jsonOf | 32397 | 1 | — | 0480-tools-1.js |
| techApi | 32398 | 23 | — | 0480-tools-1.js |
| openTech | 32421 | 3 | — | 0480-tools-1.js |
| addToolLine | 32426 | 14 | histPinned | 0480-tools-1.js |
| openToolLine | 32441 | 1 | — | 0480-tools-1.js |
| itKindOf | 32446 | 15 | — | 0480-tools-1.js |
| itWork | 32461 | 4 | — | 0480-tools-1.js |
| itPreview | 32466 | 8 | — | 0480-tools-1.js |
| itCommit | 32475 | 11 | — | 0480-tools-1.js |
| updateItBand | 32489 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32505 | 3 | — | 0480-tools-1.js |
| useTool | 32508 | 11 | — | 0480-tools-1.js |
| toolRow | 32519 | 5 | — | 0480-tools-1.js |
| openTools | 32524 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32590 | 2 | — | 0480-tools-1.js |
| PV | 32593 | 23 | — | 0480-tools-1.js |
| PHYS | 32618 | 144 | — | 0480-tools-1.js |
| sigDigits | 32763 | 8 | — | 0480-tools-1.js |
| sigRound | 32773 | 13 | — | 0480-tools-1.js |
| unitShow | 32787 | 1 | — | 0480-tools-1.js |
| supNum | 32788 | 1 | — | 0480-tools-1.js |
| unitDim | 32791 | 8 | — | 0480-tools-1.js |
| closedExpr | 32802 | 1 | — | 0480-tools-1.js |
| physValue | 32803 | 15 | — | 0480-tools-1.js |
| physParse | 32819 | 6 | — | 0480-tools-1.js |
| physSolve | 32826 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32867 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33062 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33063 | 1 | — | 0480-tools-1.js |
| prRng | 33066 | 5 | — | 0480-tools-1.js |
| prGcd | 33071 | 1 | — | 0480-tools-1.js |
| prQ | 33072 | 1 | — | 0480-tools-1.js |
| prQtext | 33073 | 1 | — | 0480-tools-1.js |
| prPoly | 33076 | 9 | — | 0480-tools-1.js |
| prMake | 33086 | 75 | — | 0480-tools-1.js |
| prSteps | 33162 | 1 | — | 0480-tools-1.js |
| prAsk | 33163 | 6 | — | 0480-tools-1.js |
| prAnswer | 33170 | 8 | — | 0480-tools-1.js |
| prParts | 33179 | 7 | — | 0480-tools-1.js |
| prJudge | 33187 | 23 | — | 0480-tools-1.js |
| prHint | 33211 | 11 | — | 0480-tools-1.js |
| prRedo | 33222 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33223 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33224 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33228 | 2 | — | 0480-tools-1.js |
| prIsIT | 33230 | 1 | — | 0480-tools-1.js |
| prSub | 33231 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33232 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33233 | 76 | — | 0480-tools-1.js |
| prAskIT | 33309 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33335 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33347 | 18 | — | 0480-tools-1.js |
| prHintIT | 33366 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33394 | 32 | — | 0480-tools-1.js |
| itGoName | 33542 | 6 | — | 0490-tools-2.js |
| itGo | 33548 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33553 | 23 | — | 0490-tools-2.js |
| openITIndex | 33576 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33590 | 13 | — | 0490-tools-2.js |
| prPrint | 33603 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33613 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33723 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33807 | 1 | — | 0490-tools-2.js |
| cardOf | 33816 | 1 | — | 0490-tools-2.js |
| levelName | 33817 | 1 | — | 0490-tools-2.js |
| openLearn | 33818 | 30 | — | 0490-tools-2.js |
| cardGraph | 33849 | 34 | — | 0490-tools-2.js |
| cardExample | 33887 | 18 | — | 0490-tools-2.js |
| cardSection | 33905 | 1 | — | 0490-tools-2.js |
| symLearned | 33922 | 1 | — | 0490-tools-2.js |
| symDictInto | 33923 | 26 | — | 0490-tools-2.js |
| symExample | 33953 | 7 | — | 0490-tools-2.js |
| symSlider | 33961 | 25 | — | 0490-tools-2.js |
| openSymCard | 33987 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34014 | 33 | — | 0490-tools-2.js |
| openCard | 34048 | 34 | — | 0490-tools-2.js |
| autoArgs | 34083 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34093 | 27 | — | 0490-tools-2.js |
| keyWhere | 34124 | 8 | — | 0490-tools-2.js |
| howShown | 34132 | 1 | — | 0490-tools-2.js |
| howGo | 34133 | 1 | — | 0490-tools-2.js |
| howRow | 34134 | 9 | — | 0490-tools-2.js |
| cardForLine | 34144 | 24 | — | 0490-tools-2.js |
| cardKeys | 34169 | 1 | — | 0490-tools-2.js |
| cardHow | 34174 | 7 | — | 0490-tools-2.js |
| lsE | 34182 | 1 | — | 0490-tools-2.js |
| lsS | 34183 | 1 | — | 0490-tools-2.js |
| ownText | 34185 | 1 | — | 0490-tools-2.js |
| lessonFill | 34196 | 10 | — | 0490-tools-2.js |
| prHow | 34208 | 1 | — | 0490-tools-2.js |
| unitSheet | 34211 | 10 | — | 0490-tools-2.js |
| newestLine | 34224 | 1 | — | 0490-tools-2.js |
| openToolId | 34225 | 1 | — | 0490-tools-2.js |
| open3dTry | 34226 | 7 | — | 0490-tools-2.js |
| needLine | 34233 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34234 | 36 | — | 0490-tools-2.js |
| openAppCard | 34270 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34289 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34294 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34302 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34314 | 8 | — | 0500-lists.js |
| openLists | 34322 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34332 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34399 | 2 | — | 0510-result-actions.js |
| copyActs | 34401 | 1 | — | 0510-result-actions.js |
| valueSheet | 34402 | 6 | — | 0510-result-actions.js |
| resultSheet | 34416 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34429 | 7 | — | 0510-result-actions.js |
| keepResult | 34443 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34617 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34825 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34867 | 1 | — | 0520-settings.js |
| updateChips | 34868 | 12 | — | 0520-settings.js |
| fitBar | 34888 | 6 | — | 0520-settings.js |
| fitEntry | 34908 | 12 | — | 0520-settings.js |
| fieldInSight | 34921 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34931 | 10 | — | 0520-settings.js |
| precisionOther | 34942 | 6 | — | 0520-settings.js |
| cycle | 34948 | 7 | — | 0520-settings.js |
| quickNow | 34959 | 1 | — | 0520-settings.js |
| quickSheet | 34960 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 34982 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35004 | 5 | — | 0530-about.js |
| shareApp | 35010 | 6 | — | 0530-about.js |
| sendFeedback | 35018 | 9 | — | 0530-about.js |
| openAbout | 35027 | 51 | — | 0530-about.js |
| loadLicenses | 35079 | 10 | — | 0530-about.js |
| openLicenses | 35089 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35119 | 1 | — | 0540-pro.js |
| proPrompt | 35125 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35162 | 5 | — | 0540-pro.js |
| openTerms | 35170 | 1 | — | 0540-pro.js |
| cautionLine | 35176 | 4 | — | 0540-pro.js |
| joinSentences | 35181 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35186 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35198 | 1 | — | 0540-pro.js |
| PRO_LINE | 35200 | 24 | — | 0540-pro.js |
| PRO_INFO | 35225 | 32 | — | 0540-pro.js |
| proFeatures | 35261 | 7 | — | 0540-pro.js |
| proIco | 35291 | 6 | — | 0540-pro.js |
| freeFeatures | 35298 | 6 | — | 0540-pro.js |
| openPro | 35304 | 7 | — | 0540-pro.js |
| proStrip | 35315 | 18 | — | 0540-pro.js |
| fillPro | 35333 | 78 | — | 0540-pro.js |
| buyPro | 35411 | 4 | — | 0540-pro.js |
| restorePro | 35415 | 5 | — | 0540-pro.js |
| proChanged | 35421 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35437 | 30 | — | 0550-export.js |
| plainNumber | 35472 | 4 | — | 0550-export.js |
| clearHistImport | 35484 | 4 | histImport | 0550-export.js |
| importHistory | 35488 | 6 | histImport | 0550-export.js |
| csvContext | 35509 | 6 | — | 0550-export.js |
| readContext | 35515 | 13 | — | 0550-export.js |
| mapSnapshot | 35528 | 1 | — | 0550-export.js |
| fitFormOk | 35533 | 1 | — | 0550-export.js |
| histArith | 35534 | 1 | — | 0550-export.js |
| histValueOk | 35535 | 1 | — | 0550-export.js |
| saysExact | 35538 | 1 | — | 0550-export.js |
| keptValueOk | 35539 | 1 | — | 0550-export.js |
| histDec | 35547 | 1 | — | 0550-export.js |
| histKindCell | 35555 | 1 | — | 0550-export.js |
| histValueCell | 35563 | 1 | — | 0550-export.js |
| histSolFits | 35566 | 9 | — | 0550-export.js |
| histValueFits | 35578 | 21 | — | 0550-export.js |
| histToolFromFile | 35603 | 15 | — | 0550-export.js |
| exprForm | 35622 | 1 | — | 0550-export.js |
| histKeyExpr | 35623 | 1 | — | 0550-export.js |
| histFromComma | 35625 | 7 | — | 0550-export.js |
| histFromFile | 35636 | 6 | — | 0550-export.js |
| histExprFromFile | 35645 | 4 | — | 0550-export.js |
| histMinute | 35651 | 1 | — | 0550-export.js |
| histFileSame | 35664 | 23 | — | 0550-export.js |
| histAnswerKey | 35690 | 6 | — | 0550-export.js |
| histSameLine | 35699 | 2 | — | 0550-export.js |
| renumberRead | 35705 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35720 | 6 | — | 0550-export.js |
| parseHistoryFile | 35727 | 94 | — | 0550-export.js |
| histCsvKey | 35846 | 1 | — | 0550-export.js |
| readHistoryFile | 35855 | 85 | histPinned | 0550-export.js |
| historyFileText | 35944 | 1 | — | 0550-export.js |
| exportHistory | 35947 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35978 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35983 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35991 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36001 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36007 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36016 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36034 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36064 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36087 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36094 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36130 | 7 | — | 0570-back-pause.js |
| resetKeys | 36141 | 5 | — | 0570-back-pause.js |
| resetSheet | 36146 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36171 | 12 | — | 0570-back-pause.js |
| undoReady | 36185 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36189 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36191 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36194 | 7 | — | 0570-back-pause.js |
| resetAll | 36201 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36231 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36240 | 23 | — | 0570-back-pause.js |
| defsOf | 36263 | 1 | — | 0570-back-pause.js |
| namesGone | 36265 | 10 | — | 0570-back-pause.js |
| putBackLater | 36278 | 7 | — | 0570-back-pause.js |
| lostSheet | 36287 | 10 | — | 0570-back-pause.js |
| resetUndo | 36297 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36358 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36367 | 4 | — | 0570-back-pause.js |
| plainObj | 36371 | 1 | — | 0570-back-pause.js |
| keptInner | 36373 | 1 | — | 0570-back-pause.js |
| nameOk | 36375 | 1 | — | 0570-back-pause.js |
| textOk | 36376 | 1 | — | 0570-back-pause.js |
| defVarOk | 36377 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36378 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36381 | 2 | — | 0570-back-pause.js |
| backupValue | 36384 | 57 | — | 0570-back-pause.js |
| backupCheck | 36444 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36493 | 4 | — | 0570-back-pause.js |
| utf8Size | 36518 | 10 | — | 0570-back-pause.js |
| megabytes | 36528 | 1 | — | 0570-back-pause.js |
| groupedInt | 36529 | 1 | — | 0570-back-pause.js |
| backupOver | 36531 | 35 | — | 0570-back-pause.js |
| backupData | 36567 | 24 | — | 0570-back-pause.js |
| backupExport | 36591 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36628 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36642 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36660 | 13 | — | 0570-back-pause.js |
| backupArrived | 36674 | 7 | — | 0570-back-pause.js |
| backupSheet | 36682 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36712 | 1 | — | 0570-back-pause.js |
| defineEach | 36714 | 13 | — | 0570-back-pause.js |
| backupApply | 36727 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36778 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36779 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36812 | 3 | — | 0580-boot.js |
| activeSkin | 36815 | 1 | — | 0580-boot.js |
| skinFace | 36817 | 6 | — | 0580-boot.js |
| openSettingAt | 36824 | 8 | — | 0580-boot.js |
| openThemes | 36833 | 5 | — | 0580-boot.js |
| closeSkinTip | 36843 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36844 | 21 | skinTip | 0580-boot.js |
| tellBars | 36868 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36878 | 7 | — | 0580-boot.js |
| addKeyHint | 36886 | 4 | — | 0580-boot.js |
| syncKeyHints | 36890 | 6 | — | 0580-boot.js |
| fitKeyHints | 36898 | 13 | — | 0580-boot.js |
| applyTheme | 36912 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36943 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36967 | 19 | — | 0580-boot.js |
| chooseLanguage | 36989 | 5 | — | 0580-boot.js |
| langAutoLabel | 36995 | 5 | — | 0580-boot.js |
| langAutoNote | 37000 | 1 | — | 0580-boot.js |
| setLanguage | 37001 | 25 | — | 0580-boot.js |
| boot | 37050 | 29 | — | 0580-boot.js |
| startupMark | 37084 | 8 | — | 0580-boot.js |
| startEngine | 37092 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
