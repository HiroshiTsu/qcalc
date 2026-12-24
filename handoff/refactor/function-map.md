# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,027、ページの関数の一番上の関数 1,650、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23053 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30950 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29981 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24440 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5181 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22797 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25878 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27849 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34517 | 208 | settings | 0520-settings.js |
| openPlot | 13684 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31702 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| curveSolidShape | 16607 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25092 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21883 | 195 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9017 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 32765 | 189 | tools | 0480-tools-1.js |
| build3d | 19201 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20876 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19967 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16830 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21675 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11391 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29581 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26231 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32507 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16350 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17393 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4654 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16102 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14382 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11559 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1795 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2786 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28083 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1639 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10750 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1802 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2291 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2527 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26403 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8140 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2751 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26531 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29854 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1799 | 49 | 2 | keepLine, releaseKept |
| histSel | 1777 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1804 | 7 | 2 | liveCell, liveCellOff |
| page | 2086 | 7 | 2 | setPage, settingsChanged |
| sugData | 12508 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1779 | 5 | 2 | memAdd, memOp |
| backupTip | 36654 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1777 | 4 | 2 | closeNews, showNews |
| fromBand | 1805 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5145 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5145 | 3 | 2 | commit, commitWork |
| skinTip | 36719 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1777 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1804 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1875 | 2 | 2 | autoFold, foldKeys |
| refitT | 808 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 889 | 1 | 2 | openSettings, saveSettings |
| livePending | 1803 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5145 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11942 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12508 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35359 | 1 | 2 | clearHistImport, importHistory |
| S | 857 | 81 | 1 | openSettings |
| NF | 928 | 44 | 1 | applyNumFmt |
| commaMode | 928 | 34 | 1 | applyNumFmt |
| engineReady | 3429 | 11 | 1 | startEngine |
| ansNos | 1657 | 10 | 1 | setAnsNos |
| PRO | 1203 | 6 | 1 | proChanged |
| keysFolded | 2335 | 6 | 1 | foldKeys |
| dualKeys | 2291 | 5 | 1 | applyDualKeys |
| histTouching | 1818 | 4 | 1 | histTouchEnd |
| rpnKeys | 2246 | 4 | 1 | buildKeypad |
| digitsSeen | 27287 | 4 | 1 | digitsMark |
| histReveal | 1808 | 3 | 1 | revealHistLine |
| pinch | 1935 | 3 | 1 | bindPinch |
| engineName | 34872 | 3 | 1 | startEngine |
| ansFromPage | 569 | 2 | 1 | setAnsFromPage |
| liveRes | 1803 | 2 | 1 | showPreview |
| progEl | 2463 | 2 | 1 | progBand |
| previewTimer | 3429 | 2 | 1 | exprChanged |
| busyTimer | 5145 | 2 | 1 | commitWork |
| flashTimer | 5468 | 2 | 1 | flashRecorded |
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
| bindPress | 2159 | 26 | — | 0080-elements-1.js |
| openVarPop | 2188 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2202 | 1 | — | 0080-elements-1.js |
| symPage | 2206 | 23 | — | 0080-elements-1.js |
| symFields | 2230 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2247 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2293 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2316 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2317 | 12 | — | 0080-elements-1.js |
| foldKeys | 2336 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2352 | 35 | — | 0080-elements-1.js |
| setPage | 2387 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2400 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2413 | 9 | — | 0080-elements-1.js |
| progOn | 2433 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2434 | 4 | — | 0080-elements-1.js |
| progType | 2439 | 7 | — | 0080-elements-1.js |
| progInt | 2447 | 5 | — | 0080-elements-1.js |
| progParts | 2452 | 11 | — | 0080-elements-1.js |
| progBand | 2464 | 10 | progEl | 0080-elements-1.js |
| progSave | 2474 | 1 | — | 0080-elements-1.js |
| rpnClean | 2490 | 10 | — | 0080-elements-1.js |
| rpnItem | 2501 | 8 | — | 0080-elements-1.js |
| rpnLine | 2510 | 1 | — | 0080-elements-1.js |
| rpnFill | 2512 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2519 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2526 | 1 | — | 0080-elements-1.js |
| rpnSave | 2528 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2529 | 1 | — | 0080-elements-1.js |
| rpnKey | 2533 | 7 | — | 0080-elements-1.js |
| rpnArg | 2543 | 14 | — | 0080-elements-1.js |
| rpnWork | 2560 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2570 | 1 | — | 0080-elements-1.js |
| rpnTake | 2571 | 15 | — | 0080-elements-1.js |
| rpnOp | 2586 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2611 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2622 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2633 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2639 | 7 | — | 0080-elements-1.js |
| rpnShown | 2650 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2663 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2694 | 6 | — | 0080-elements-1.js |
| progRefresh | 2701 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2706 | 37 | — | 0080-elements-1.js |
| offerUndo | 2752 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2757 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2775 | 8 | — | 0080-elements-1.js |
| tgt | 2787 | 1 | — | 0080-elements-1.js |
| targetChanged | 2788 | 1 | — | 0080-elements-1.js |
| boxSelected | 2790 | 1 | — | 0080-elements-1.js |
| insert | 2791 | 32 | — | 0080-elements-1.js |
| naturalKey | 2828 | 17 | — | 0080-elements-1.js |
| naturalMove | 2847 | 11 | — | 0080-elements-1.js |
| mlOn | 2865 | 1 | — | 0080-elements-1.js |
| mlSetup | 2876 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2905 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2907 | 1 | — | 0080-elements-1.js |
| mlFromField | 2910 | 12 | — | 0080-elements-1.js |
| mlChanged | 2923 | 12 | — | 0080-elements-1.js |
| mlWords | 2936 | 5 | — | 0080-elements-1.js |
| mlTeX | 2946 | 15 | — | 0080-elements-1.js |
| mlInsert | 2962 | 11 | — | 0080-elements-1.js |
| mlAction | 2974 | 9 | — | 0080-elements-1.js |
| action | 2983 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3073 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3191 | 14 | — | 0080-elements-1.js |
| autosize | 3205 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3227 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3234 | 15 | — | 0080-elements-1.js |
| revealX | 3249 | 15 | — | 0080-elements-1.js |
| focusExpr | 3264 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3282 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3322 | 1 | — | 0086-key-modes.js |
| kmParen | 3324 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3330 | 5 | — | 0086-key-modes.js |
| kmPlace | 3337 | 4 | — | 0086-key-modes.js |
| kmBuild | 3341 | 15 | — | 0086-key-modes.js |
| kmSet | 3356 | 4 | — | 0086-key-modes.js |
| kmSync | 3361 | 18 | — | 0086-key-modes.js |
| kmLeave | 3380 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3384 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3402 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3413 | 6 | — | 0090-elements-2.js |
| normalizeField | 3419 | 7 | — | 0090-elements-2.js |
| noteField | 3436 | 9 | — | 0090-elements-2.js |
| stepField | 3445 | 13 | — | 0090-elements-2.js |
| syncTyping | 3460 | 1 | — | 0090-elements-2.js |
| exprChanged | 3461 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3482 | 1 | — | 0090-elements-2.js |
| asRead | 3483 | 1 | — | 0090-elements-2.js |
| treeProblem | 3485 | 17 | — | 0090-elements-2.js |
| isOpen | 3503 | 1 | — | 0090-elements-2.js |
| updateMathView | 3507 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3537 | 8 | — | 0090-elements-2.js |
| mathMarks | 3548 | 9 | — | 0090-elements-2.js |
| naturalSource | 3560 | 8 | — | 0090-elements-2.js |
| revealAt | 3568 | 10 | — | 0090-elements-2.js |
| revealIn | 3579 | 5 | — | 0090-elements-2.js |
| inputNotes | 3616 | 75 | — | 0090-elements-2.js |
| withNotes | 3693 | 10 | — | 0090-elements-2.js |
| previewFor | 3705 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3730 | 9 | — | 0090-elements-2.js |
| previewRefs | 3742 | 9 | — | 0090-elements-2.js |
| runPreview | 3751 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3788 | 16 | — | 0090-elements-2.js |
| shownText | 3805 | 6 | — | 0090-elements-2.js |
| displayResult | 3811 | 6 | — | 0090-elements-2.js |
| copyResultText | 3819 | 5 | — | 0090-elements-2.js |
| latexOf | 3827 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3861 | 20 | — | 0090-elements-2.js |
| ungroupText | 3883 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3889 | 4 | — | 0090-elements-2.js |
| resultText | 3893 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3904 | 40 | — | 0090-elements-2.js |
| supText | 3957 | 1 | — | 0090-elements-2.js |
| topApprox | 3959 | 13 | — | 0090-elements-2.js |
| resultLines | 3973 | 7 | — | 0090-elements-2.js |
| hasUnits | 3981 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3987 | 7 | — | 0090-elements-2.js |
| numberNodes | 3997 | 41 | — | 0090-elements-2.js |
| plainInto | 4039 | 14 | — | 0090-elements-2.js |
| groupText | 4059 | 14 | — | 0090-elements-2.js |
| mathWords | 4077 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4141 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4172 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4209 | 7 | — | 0090-elements-2.js |
| showResult | 4216 | 20 | — | 0090-elements-2.js |
| showReply | 4236 | 1 | — | 0090-elements-2.js |
| fitLines | 4239 | 33 | — | 0090-elements-2.js |
| isMathWord | 4275 | 1 | — | 0090-elements-2.js |
| mathResult | 4278 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4418 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4419 | 6 | — | 0090-elements-2.js |
| localMessage | 4425 | 13 | — | 0090-elements-2.js |
| sayable | 4446 | 1 | — | 0090-elements-2.js |
| POLE | 4447 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4448 | 1 | — | 0090-elements-2.js |
| typedCall | 4450 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4454 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4465 | 1 | — | 0100-giac-1.js |
| casKind | 4469 | 4 | — | 0100-giac-1.js |
| lateReply | 4473 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4475 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4486 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4487 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4497 | 7 | — | 0100-giac-1.js |
| casHint | 4505 | 13 | — | 0100-giac-1.js |
| casLoad | 4521 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4525 | 9 | — | 0100-giac-1.js |
| casFailText | 4536 | 1 | — | 0100-giac-1.js |
| casPlain | 4543 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4544 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4549 | 6 | — | 0100-giac-1.js |
| casChecks | 4558 | 1 | — | 0100-giac-1.js |
| casSame | 4559 | 1 | — | 0100-giac-1.js |
| casClose | 4559 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4560 | 1 | — | 0100-giac-1.js |
| casCheck | 4560 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4567 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4597 | 21 | — | 0100-giac-1.js |
| casAngled | 4623 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4629 | 12 | — | 0100-giac-1.js |
| casSigned | 4644 | 9 | — | 0100-giac-1.js |
| casTry | 4654 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4800 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4823 | 64 | — | 0100-giac-1.js |
| whyNone | 4888 | 6 | — | 0100-giac-1.js |
| topArgs | 4895 | 10 | — | 0100-giac-1.js |
| orderNote | 4907 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4910 | 1 | — | 0100-giac-1.js |
| engineForm | 4911 | 1 | — | 0100-giac-1.js |
| exactAgain | 4922 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4933 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4971 | 15 | — | 0100-giac-1.js |
| quantityName | 4986 | 1 | — | 0100-giac-1.js |
| dimText | 4988 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5000 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5005 | 25 | — | 0100-giac-1.js |
| showPreview | 5038 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5050 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5051 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5052 | 36 | — | 0100-giac-1.js |
| inchHint | 5091 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5102 | 1 | — | 0100-giac-1.js |
| symbolNote | 5105 | 21 | — | 0100-giac-1.js |
| inchNote | 5126 | 11 | — | 0100-giac-1.js |
| cutMessage | 5138 | 6 | — | 0100-giac-1.js |
| commit | 5162 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5178 | 3 | — | 0100-giac-1.js |
| commitWork | 5181 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5462 | 1 | — | 0100-giac-1.js |
| keptStale | 5463 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5465 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5469 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5476 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5522 | 19 | — | 0100-giac-1.js |
| releaseKept | 5543 | 31 | kept | 0100-giac-1.js |
| keptCut | 5580 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5631 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5656 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5666 | 16 | — | 0100-giac-1.js |
| definitionMade | 5682 | 24 | — | 0100-giac-1.js |
| setInput | 5706 | 12 | — | 0100-giac-1.js |
| hasAns | 5724 | 1 | — | 0110-giac-2.js |
| ansResolved | 5725 | 14 | — | 0110-giac-2.js |
| ansAgain | 5744 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5768 | 7 | — | 0110-giac-2.js |
| announce | 5800 | 7 | — | 0110-giac-2.js |
| formBoxes | 5833 | 1 | — | 0110-giac-2.js |
| cfRow | 5835 | 1 | — | 0110-giac-2.js |
| cfCol | 5836 | 1 | — | 0110-giac-2.js |
| cfOp | 5837 | 1 | — | 0110-giac-2.js |
| cfBig | 5838 | 1 | — | 0110-giac-2.js |
| cfT | 5839 | 1 | — | 0110-giac-2.js |
| cfLbl | 5840 | 1 | — | 0110-giac-2.js |
| textWidth | 5940 | 1 | — | 0110-giac-2.js |
| cfTeX | 5942 | 1 | — | 0110-giac-2.js |
| renderTeX | 5943 | 4 | — | 0110-giac-2.js |
| scanBox | 5951 | 11 | — | 0110-giac-2.js |
| boxText | 5963 | 5 | — | 0110-giac-2.js |
| asUnknown | 5971 | 5 | — | 0110-giac-2.js |
| formUnknown | 5979 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5981 | 9 | — | 0110-giac-2.js |
| formVar | 5991 | 5 | — | 0110-giac-2.js |
| formValue | 5996 | 10 | — | 0110-giac-2.js |
| eqNames | 6007 | 4 | — | 0110-giac-2.js |
| countEq | 6011 | 1 | — | 0110-giac-2.js |
| formProblems | 6013 | 36 | — | 0110-giac-2.js |
| formMissing | 6050 | 9 | — | 0110-giac-2.js |
| openForm | 6060 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6183 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6245 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6269 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6319 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6323 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6358 | 7 | — | 0110-giac-2.js |
| showCellPos | 6365 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6370 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6398 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6408 | 1 | — | 0110-giac-2.js |
| buildEquations | 6409 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6443 | 2 | — | 0110-giac-2.js |
| removeEquation | 6445 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6456 | 6 | — | 0110-giac-2.js |
| eqSide | 6463 | 5 | — | 0110-giac-2.js |
| solveExpr | 6468 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6482 | 4 | — | 0110-giac-2.js |
| closeForm | 6486 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6498 | 4 | — | 0110-giac-2.js |
| focusBox | 6505 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6514 | 11 | — | 0110-giac-2.js |
| formEnter | 6528 | 17 | — | 0110-giac-2.js |
| formChanged | 6545 | 68 | — | 0110-giac-2.js |
| revealResult | 6617 | 14 | — | 0110-giac-2.js |
| formInsert | 6632 | 17 | — | 0110-giac-2.js |
| formCalculate | 6649 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6682 | 8 | — | 0110-giac-2.js |
| formRestore | 6690 | 8 | — | 0110-giac-2.js |
| formRemember | 6699 | 19 | — | 0110-giac-2.js |
| keepDraft | 6721 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6726 | 5 | — | 0110-giac-2.js |
| formStep | 6732 | 14 | — | 0110-giac-2.js |
| formClear | 6746 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6757 | 23 | — | 0110-giac-2.js |
| matrixCells | 6781 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6791 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6804 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6821 | 11 | — | 0110-giac-2.js |
| pasteValue | 6834 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6842 | 10 | — | 0110-giac-2.js |
| pastedValues | 6853 | 12 | — | 0110-giac-2.js |
| pasteText | 6867 | 6 | — | 0110-giac-2.js |
| clipApi | 6876 | 1 | — | 0110-giac-2.js |
| clipShow | 6879 | 4 | — | 0110-giac-2.js |
| clipLook | 6883 | 8 | — | 0110-giac-2.js |
| clipPaste | 6891 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6904 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6971 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6980 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7009 | 27 | — | 0110-giac-2.js |
| parseBlock | 7036 | 17 | — | 0110-giac-2.js |
| formPaste | 7053 | 42 | — | 0110-giac-2.js |
| splitTop | 7097 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7108 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7151 | 9 | — | 0110-giac-2.js |
| hasX | 7166 | 1 | — | 0110-giac-2.js |
| r6 | 7167 | 1 | — | 0110-giac-2.js |
| eqVars | 7168 | 4 | — | 0110-giac-2.js |
| formGraphable | 7172 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7192 | 12 | — | 0110-giac-2.js |
| around | 7204 | 1 | — | 0110-giac-2.js |
| pairText | 7205 | 1 | — | 0110-giac-2.js |
| formGraph | 7206 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7290 | 11 | — | 0120-giac-3.js |
| plotSystem | 7302 | 15 | — | 0120-giac-3.js |
| matrixRows | 7328 | 15 | — | 0120-giac-3.js |
| graphRoute | 7343 | 39 | — | 0120-giac-3.js |
| graphOf | 7382 | 23 | — | 0120-giac-3.js |
| graphLabel | 7406 | 2 | — | 0120-giac-3.js |
| plottable | 7413 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7422 | 1 | — | 0120-giac-3.js |
| beforeClose | 7424 | 4 | — | 0120-giac-3.js |
| selectBox | 7430 | 17 | — | 0120-giac-3.js |
| firstPart | 7449 | 1 | — | 0120-giac-3.js |
| referenceParts | 7463 | 1 | — | 0120-giac-3.js |
| referenceText | 7464 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7465 | 1 | — | 0120-giac-3.js |
| lineRefs | 7467 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7468 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7495 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7502 | 22 | — | 0120-giac-3.js |
| putAns | 7528 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7539 | 1 | — | 0120-giac-3.js |
| isOwnName | 7550 | 1 | — | 0120-giac-3.js |
| ansApart | 7551 | 1 | — | 0120-giac-3.js |
| ansFixed | 7552 | 12 | — | 0120-giac-3.js |
| ansNot | 7564 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7578 | 1 | — | 0120-giac-3.js |
| hasConstant | 7609 | 4 | — | 0120-giac-3.js |
| rowValue | 7614 | 9 | — | 0120-giac-3.js |
| insertText | 7626 | 1 | — | 0120-giac-3.js |
| wrapValue | 7627 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7630 | 7 | — | 0120-giac-3.js |
| roundHowText | 7638 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7644 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7650 | 1 | — | 0120-giac-3.js |
| sureZeros | 7655 | 5 | — | 0120-giac-3.js |
| farFrom | 7661 | 8 | — | 0120-giac-3.js |
| halfUlp | 7670 | 1 | — | 0120-giac-3.js |
| keptValue | 7678 | 8 | — | 0120-giac-3.js |
| applyUnc | 7688 | 1 | — | 0120-giac-3.js |
| settlePM | 7693 | 1 | — | 0120-giac-3.js |
| settleUnc | 7698 | 23 | — | 0120-giac-3.js |
| pmRight | 7738 | 1 | — | 0120-giac-3.js |
| lossKind | 7739 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7754 | 1 | — | 0120-giac-3.js |
| lossFound | 7758 | 18 | — | 0120-giac-3.js |
| settleLoss | 7778 | 35 | — | 0120-giac-3.js |
| lossPreview | 7815 | 6 | — | 0120-giac-3.js |
| decParts | 7823 | 1 | — | 0120-giac-3.js |
| sigDigits | 7825 | 1 | — | 0120-giac-3.js |
| roundSig | 7827 | 1 | — | 0120-giac-3.js |
| decAgree | 7829 | 1 | — | 0120-giac-3.js |
| curPrecision | 7831 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7835 | 1 | — | 0120-giac-3.js |
| ansBack | 7851 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7869 | 1 | — | 0120-giac-3.js |
| bigGet | 7875 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7878 | 1 | — | 0120-giac-3.js |
| bigTried | 7879 | 1 | — | 0120-giac-3.js |
| hpGet | 7880 | 1 | — | 0120-giac-3.js |
| selUnc | 7884 | 5 | — | 0120-giac-3.js |
| lineUsable | 7890 | 1 | — | 0120-giac-3.js |
| refApprox | 7892 | 7 | — | 0120-giac-3.js |
| refineRefs | 7903 | 36 | — | 0120-giac-3.js |
| askExact | 7945 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7953 | 10 | — | 0120-giac-3.js |
| knowSure | 7965 | 26 | — | 0120-giac-3.js |
| sureRefs | 7992 | 6 | — | 0120-giac-3.js |
| lineAgain | 8003 | 1 | — | 0120-giac-3.js |
| ungrouped | 8004 | 1 | — | 0120-giac-3.js |
| bigExact | 8005 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8046 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8058 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8064 | 4 | — | 0120-giac-3.js |
| insertResult | 8069 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8107 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8116 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8118 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8124 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8125 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8133 | 1 | — | 0120-giac-3.js |
| renderHistory | 8141 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8180 | 4 | — | 0120-giac-3.js |
| drawOlder | 8184 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8199 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8203 | 12 | — | 0120-giac-3.js |
| historyItem | 8216 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8279 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8305 | 16 | — | 0120-giac-3.js |
| oneItems | 8327 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8328 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8329 | 11 | — | 0120-giac-3.js |
| oneLines | 8340 | 14 | — | 0120-giac-3.js |
| edgeFade | 8356 | 6 | — | 0120-giac-3.js |
| fadeSel | 8366 | 1 | — | 0120-giac-3.js |
| fadesIn | 8367 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8380 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8389 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8419 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8470 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8471 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8479 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8514 | 1 | — | 0120-giac-3.js |
| historyMenu | 8515 | 93 | — | 0120-giac-3.js |
| functionOfX | 8611 | 8 | — | 0120-giac-3.js |
| outerParens | 8620 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8639 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8698 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8708 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8718 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8731 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8735 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8747 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8749 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8762 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8765 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8785 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8791 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8792 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8799 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8829 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8830 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8834 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8852 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8970 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9017 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9206 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9268 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9300 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9321 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10435 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10449 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10452 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10458 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10459 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10476 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10480 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10481 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10493 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10503 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10565 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10605 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10734 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10776 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10783 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10784 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10796 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10797 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10798 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10799 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10805 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10831 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10839 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10905 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10947 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10956 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10965 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10974 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10984 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10998 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11014 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11019 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11031 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11032 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11034 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11037 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11043 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11056 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11057 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11059 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11066 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11084 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11095 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11100 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11114 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11130 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11137 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11145 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11146 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11195 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11197 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11241 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11259 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11267 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11288 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11289 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11302 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11318 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11352 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11366 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11373 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11374 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11386 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11391 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11551 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11561 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11579 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11588 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11609 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11615 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11636 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11642 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11652 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11667 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11699 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11704 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11743 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11773 | 4 | — | 0150-a-line-of-the.js |
| layers | 11777 | 17 | — | 0150-a-line-of-the.js |
| panel | 11796 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11841 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11914 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11922 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11943 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11948 | 14 | — | 0160-examples.js |
| runStarter | 11962 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11972 | 1 | — | 0160-examples.js |
| useExample | 12114 | 5 | — | 0160-examples.js |
| openExamples | 12119 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12153 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12193 | 7 | — | 0170-catalogs.js |
| catName | 12237 | 1 | — | 0170-catalogs.js |
| openCatalog | 12356 | 73 | — | 0170-catalogs.js |
| localName | 12434 | 6 | — | 0170-catalogs.js |
| catalogRow | 12440 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12481 | 11 | — | 0170-catalogs.js |
| useItem | 12492 | 5 | — | 0170-catalogs.js |
| unitText | 12534 | 5 | — | 0170-catalogs.js |
| loadSugData | 12539 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12546 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12574 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12590 | 15 | — | 0170-catalogs.js |
| unitsIn | 12607 | 14 | — | 0170-catalogs.js |
| unitNote | 12621 | 1 | — | 0170-catalogs.js |
| conversionChips | 12656 | 13 | — | 0170-catalogs.js |
| nameChips | 12671 | 40 | — | 0170-catalogs.js |
| unitCategory | 12712 | 4 | — | 0170-catalogs.js |
| showSuggest | 12716 | 11 | — | 0170-catalogs.js |
| applySuggest | 12728 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12749 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12791 | 62 | — | 0170-catalogs.js |
| argContext | 12859 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12877 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12913 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12941 | 1 | — | 0180-plot.js |
| topParts | 12943 | 12 | — | 0180-plot.js |
| topEquals | 12956 | 9 | — | 0180-plot.js |
| polarText | 12966 | 1 | — | 0180-plot.js |
| lineItems | 12968 | 28 | — | 0180-plot.js |
| equal2dKey | 13000 | 1 | — | 0180-plot.js |
| equal2dFor | 13001 | 9 | — | 0180-plot.js |
| plotItems | 13010 | 7 | — | 0180-plot.js |
| itemDefines | 13020 | 1 | — | 0180-plot.js |
| boxKind | 13035 | 1 | — | 0180-plot.js |
| tRange | 13037 | 1 | — | 0180-plot.js |
| sampleCurve | 13039 | 27 | — | 0180-plot.js |
| marchCells | 13068 | 48 | — | 0180-plot.js |
| gridAxis | 13116 | 1 | — | 0180-plot.js |
| computeImplicit | 13118 | 50 | — | 0180-plot.js |
| implicitWindow | 13169 | 8 | — | 0180-plot.js |
| shownExpr | 13180 | 1 | — | 0180-plot.js |
| setItems | 13181 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13221 | 1 | — | 0190-sliders.js |
| sliderLetters | 13223 | 10 | — | 0190-sliders.js |
| withSliders | 13234 | 4 | — | 0190-sliders.js |
| sliderOf | 13241 | 9 | — | 0190-sliders.js |
| sliderSet | 13250 | 5 | — | 0190-sliders.js |
| sliderValues | 13255 | 5 | — | 0190-sliders.js |
| sliderShown | 13260 | 1 | — | 0190-sliders.js |
| sliderBox | 13263 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13391 | 22 | — | 0190-sliders.js |
| sliderGif | 13415 | 39 | — | 0190-sliders.js |
| frameWithBand | 13455 | 12 | — | 0190-sliders.js |
| closedCurve | 13469 | 6 | — | 0190-sliders.js |
| selfCrossings | 13481 | 35 | — | 0190-sliders.js |
| crossesItself | 13516 | 38 | — | 0190-sliders.js |
| overlapShare | 13557 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13593 | 1 | — | 0190-sliders.js |
| curveValue | 13594 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13610 | 23 | — | 0190-sliders.js |
| computeCurves | 13633 | 12 | — | 0190-sliders.js |
| curvesBox | 13646 | 8 | — | 0190-sliders.js |
| drawCurves | 13654 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13674 | 10 | — | 0190-sliders.js |
| openPlot | 13684 | 207 | — | 0190-sliders.js |
| openPlotWith | 13899 | 30 | — | 0190-sliders.js |
| askEngine | 13934 | 4 | — | 0190-sliders.js |
| askNumber | 13943 | 4 | — | 0190-sliders.js |
| askText | 13949 | 1 | — | 0190-sliders.js |
| withoutC | 13953 | 8 | — | 0190-sliders.js |
| applyPending | 13962 | 45 | — | 0190-sliders.js |
| compute | 14007 | 98 | — | 0190-sliders.js |
| autoView | 14105 | 50 | — | 0190-sliders.js |
| ctlRoom | 14156 | 4 | — | 0190-sliders.js |
| withoutRoom | 14161 | 5 | — | 0190-sliders.js |
| gifRoom | 14167 | 5 | — | 0190-sliders.js |
| niceStep | 14172 | 6 | — | 0190-sliders.js |
| fmt | 14179 | 7 | — | 0190-sliders.js |
| gridValues | 14188 | 8 | — | 0190-sliders.js |
| viewOk | 14197 | 4 | — | 0190-sliders.js |
| draw | 14201 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14312 | 27 | — | 0190-sliders.js |
| shortValue | 14341 | 10 | — | 0190-sliders.js |
| zoom | 14351 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14382 | 134 | — | 0190-sliders.js |
| showPoint | 14516 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14542 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14590 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14591 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14596 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14612 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14616 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14617 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14632 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14661 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14671 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14692 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14744 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14748 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14749 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14751 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14755 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14766 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14777 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14787 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14813 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14829 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14850 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14857 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14864 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14883 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14901 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14903 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14916 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14943 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14945 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14950 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14963 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14971 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14973 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14993 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15016 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15022 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15029 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15048 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15079 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15091 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15104 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15106 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15111 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15117 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15118 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15120 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15121 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15128 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15139 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15167 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15235 | 62 | — | 0230-area.js |
| syncAreaBox | 15298 | 8 | — | 0230-area.js |
| setAreaOpen | 15308 | 11 | — | 0230-area.js |
| revToggled | 15321 | 11 | — | 0230-area.js |
| revFailed | 15340 | 6 | — | 0230-area.js |
| revLit | 15346 | 1 | — | 0230-area.js |
| revTo3d | 15347 | 25 | — | 0230-area.js |
| revHint | 15374 | 13 | — | 0230-area.js |
| revReady | 15389 | 7 | — | 0230-area.js |
| buildShapes | 15400 | 27 | — | 0230-area.js |
| buildShapes2d | 15427 | 1 | — | 0230-area.js |
| drawShape2d | 15430 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15442 | 23 | — | 0230-area.js |
| areaG | 15465 | 1 | — | 0230-area.js |
| areaTyped | 15469 | 1 | — | 0230-area.js |
| areaPairChanged | 15470 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15542 | 16 | — | 0230-area.js |
| findCrossings | 15562 | 35 | — | 0230-area.js |
| crossingsOver | 15600 | 12 | — | 0230-area.js |
| niceNumber | 15614 | 14 | — | 0230-area.js |
| short | 15628 | 1 | — | 0230-area.js |
| splitRoots | 15630 | 8 | — | 0230-area.js |
| computeArea | 15641 | 11 | — | 0230-area.js |
| areaNotDrawn | 15653 | 10 | — | 0230-area.js |
| areaKey | 15664 | 4 | — | 0230-area.js |
| showAreaMode | 15668 | 7 | — | 0230-area.js |
| setAreaMode | 15675 | 11 | — | 0230-area.js |
| revealArea | 15687 | 9 | — | 0230-area.js |
| computeAreaOnly | 15697 | 75 | — | 0230-area.js |
| seriesY | 15774 | 11 | — | 0230-area.js |
| drawArea | 15785 | 88 | — | 0230-area.js |
| fmtK | 15874 | 5 | — | 0230-area.js |
| revState | 15880 | 4 | — | 0230-area.js |
| revUndoable | 15884 | 12 | — | 0230-area.js |
| revRestore | 15896 | 7 | — | 0230-area.js |
| revOpen | 15904 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15923 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15924 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15926 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15931 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15943 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15946 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15961 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15995 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16002 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16010 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16031 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16041 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16045 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16100 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16102 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16240 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16267 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16350 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16496 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16528 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16541 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16557 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16558 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16560 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16572 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16585 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16592 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16596 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16607 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16813 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16830 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16995 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17013 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17016 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17040 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17060 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17067 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17092 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17105 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17171 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17284 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17319 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17332 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17362 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17384 | 1 | — | 0260-volume.js |
| shapeTo3d | 17386 | 7 | — | 0260-volume.js |
| buildVolume3d | 17393 | 143 | — | 0260-volume.js |
| volumeAuto | 17538 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17550 | 6 | — | 0260-volume.js |
| drawSphere | 17558 | 26 | — | 0260-volume.js |
| clearVolume | 17585 | 8 | — | 0260-volume.js |
| setVolumeShade | 17595 | 15 | — | 0260-volume.js |
| solidNow | 17618 | 7 | — | 0260-volume.js |
| showSolidValues | 17625 | 17 | — | 0260-volume.js |
| solidRefresh | 17643 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17648 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17655 | 30 | — | 0260-volume.js |
| volumeSetup | 17686 | 10 | — | 0260-volume.js |
| realRegion | 17706 | 10 | — | 0260-volume.js |
| findRealRegion | 17716 | 58 | — | 0260-volume.js |
| signChanges | 17775 | 9 | — | 0260-volume.js |
| polar | 17784 | 1 | — | 0260-volume.js |
| regionExpr | 17787 | 6 | — | 0260-volume.js |
| regionNumeric | 17795 | 10 | — | 0260-volume.js |
| regionDigits | 17806 | 1 | — | 0260-volume.js |
| regionExact | 17812 | 1 | — | 0260-volume.js |
| regionIntegral | 17815 | 9 | — | 0260-volume.js |
| aboutValue | 17825 | 1 | — | 0260-volume.js |
| computeVolume | 17828 | 32 | — | 0260-volume.js |
| encOffer | 17863 | 9 | — | 0260-volume.js |
| computeSurface | 17874 | 64 | — | 0260-volume.js |
| encD | 17961 | 1 | — | 0260-volume.js |
| encGrid | 17963 | 5 | — | 0260-volume.js |
| encParts | 17969 | 22 | — | 0260-volume.js |
| encEdge | 17993 | 14 | — | 0260-volume.js |
| nearSimples | 18008 | 12 | — | 0260-volume.js |
| nearSimple | 18020 | 1 | — | 0260-volume.js |
| shiftSq | 18022 | 1 | — | 0260-volume.js |
| encValues | 18024 | 1 | — | 0260-volume.js |
| encRound | 18026 | 39 | — | 0260-volume.js |
| encRect | 18067 | 33 | — | 0260-volume.js |
| encSum | 18102 | 28 | — | 0260-volume.js |
| encNumeric | 18132 | 6 | — | 0260-volume.js |
| encText | 18139 | 12 | — | 0260-volume.js |
| encExpr | 18153 | 13 | — | 0260-volume.js |
| encIntegral | 18168 | 20 | — | 0260-volume.js |
| encRegion | 18191 | 34 | — | 0260-volume.js |
| computeEnclosed | 18226 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18316 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18317 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18330 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18342 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18363 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18365 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18465 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18538 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18555 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18555 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18557 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18564 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18579 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18587 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18593 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18627 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18637 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18649 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18733 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18739 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18748 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18820 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18822 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18831 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18856 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18887 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18953 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18973 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18986 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18997 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18998 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19004 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19054 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19055 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19061 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19085 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19094 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19125 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19132 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19135 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19142 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19160 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19164 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19188 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19195 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19200 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19201 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19385 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19398 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19448 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19456 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19472 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19506 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19524 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19525 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19532 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19538 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19550 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19555 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19570 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19589 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19610 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19660 | 10 | — | 0290-3d-plot-1.js |
| labText | 19671 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19674 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19675 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19686 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19701 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19706 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19725 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19740 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19769 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19771 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19773 | 1 | — | 0290-3d-plot-1.js |
| digits | 19775 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19785 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19789 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19796 | 29 | — | 0290-3d-plot-1.js |
| digText | 19826 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19835 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19837 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19839 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19843 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19855 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19935 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19944 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19960 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19967 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20140 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20167 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20196 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20217 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20229 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20242 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20255 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20313 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20316 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20345 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20423 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20454 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20495 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20540 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20547 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20553 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20562 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20567 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20573 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20574 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20575 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20579 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20580 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20581 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20589 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20641 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20665 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20722 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20752 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20783 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20807 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20814 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20869 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20876 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21087 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21106 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21149 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21152 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21153 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21155 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21159 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21165 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21280 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21329 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21349 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21484 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21497 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21554 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21675 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21840 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21883 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22083 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22104 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22106 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22117 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22136 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22167 | 1 | — | 0310-3d-plot-3.js |
| pp | 22169 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22172 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22179 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22189 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22196 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22234 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22274 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22282 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22289 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22319 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22321 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22328 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22345 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22359 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22434 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22549 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22619 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22648 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22701 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22726 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22785 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22797 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23049 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23053 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23836 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23849 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23870 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23901 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24121 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24122 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24124 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24133 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24134 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24136 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24139 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24140 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24146 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24157 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24158 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24171 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24204 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24218 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24238 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24261 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24285 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24306 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24321 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24341 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24367 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24377 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24401 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24414 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24440 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24977 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24983 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24985 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25004 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25062 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25066 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25072 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25080 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25092 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25298 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25301 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25304 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25305 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25306 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25332 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25339 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25351 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25360 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25380 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25403 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25409 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25413 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25432 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25470 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25514 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25548 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25550 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25551 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25557 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25559 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25571 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25584 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25596 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25607 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25626 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25639 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25661 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25668 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25680 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25685 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25730 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25758 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25773 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25810 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25878 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26098 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26123 | 14 | — | 0380-user-definitions.js |
| noteNames | 26138 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26157 | 8 | — | 0380-user-definitions.js |
| noArgument | 26166 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26167 | 27 | — | 0380-user-definitions.js |
| renameDef | 26198 | 9 | — | 0380-user-definitions.js |
| defsNow | 26208 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26214 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26230 | 1 | — | 0380-user-definitions.js |
| openDefs | 26231 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26377 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26385 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26404 | 9 | — | 0390-exchange-rates.js |
| openRates | 26413 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26447 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26457 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26458 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26467 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26478 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26488 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26532 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26553 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26565 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26578 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26591 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26592 | 28 | — | 0400-history-search-selection.js |
| selKey | 26625 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26626 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26650 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26675 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26683 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26712 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26720 | 12 | — | 0400-history-search-selection.js |
| selMore | 26732 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26805 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26810 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26822 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26823 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26839 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26848 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26873 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26898 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26912 | 7 | — | 0410-memory-keys.js |
| showMemory | 26919 | 10 | — | 0410-memory-keys.js |
| memOp | 26935 | 18 | memory | 0410-memory-keys.js |
| memRecall | 26953 | 3 | — | 0410-memory-keys.js |
| memAdd | 26956 | 26 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27021 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27026 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27043 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27053 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27059 | 5 | — | 0420-what-is-new.js |
| closeNews | 27066 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27067 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27118 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27141 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27142 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27145 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27156 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27158 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27187 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27197 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27202 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27211 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27261 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27263 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27279 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27288 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27297 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27315 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27337 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27355 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27364 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27381 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27384 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27390 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27399 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27409 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27420 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27444 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27465 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27466 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27480 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27486 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27492 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27507 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27611 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27618 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27646 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27652 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27661 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27668 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27675 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27677 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27683 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27688 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27693 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27694 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27695 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27704 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27709 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27720 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27727 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27751 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27754 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27771 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27802 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27809 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27812 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27815 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27819 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27830 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27849 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28068 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28086 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28088 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28096 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28099 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28108 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28115 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28122 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28150 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28151 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28155 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28167 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28181 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28243 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28276 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28364 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28377 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28410 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28474 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28476 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28514 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28521 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28523 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28524 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28526 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28526 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28528 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28530 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28533 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28537 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28537 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28539 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28540 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28541 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28543 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28545 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28558 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28562 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28563 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28567 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28626 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28636 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28646 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28744 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28818 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28867 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28941 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28981 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28987 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29045 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29052 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29054 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29074 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29075 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29076 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29078 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29081 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29082 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29128 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29143 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29147 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29153 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29159 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29205 | 1 | — | 0450-conversion.js |
| fuelFrom | 29206 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29209 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29228 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29230 | 5 | — | 0460-statistics-1.js |
| statNum | 29236 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29251 | 5 | — | 0460-statistics-1.js |
| statVal | 29260 | 4 | — | 0460-statistics-1.js |
| statPlain | 29272 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29283 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29295 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29307 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29320 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29327 | 4 | — | 0460-statistics-1.js |
| statMedian | 29337 | 1 | — | 0460-statistics-1.js |
| statSum | 29341 | 5 | — | 0460-statistics-1.js |
| statOne | 29347 | 17 | — | 0460-statistics-1.js |
| allSame | 29367 | 1 | — | 0460-statistics-1.js |
| statLine | 29370 | 17 | — | 0460-statistics-1.js |
| statR2 | 29389 | 10 | — | 0460-statistics-1.js |
| statModels | 29400 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29517 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29530 | 21 | — | 0460-statistics-1.js |
| slipKey | 29579 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29581 | 155 | — | 0460-statistics-1.js |
| importDecode | 29751 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29768 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29789 | 7 | — | 0460-statistics-1.js |
| importParse | 29797 | 33 | — | 0460-statistics-1.js |
| importFailText | 29830 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29841 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29856 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29931 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29955 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29961 | 2 | — | 0460-statistics-1.js |
| noteWord | 29965 | 1 | — | 0460-statistics-1.js |
| noteUses | 29967 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29981 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30655 | 9 | — | 0460-statistics-1.js |
| DISTS | 30665 | 7 | — | 0460-statistics-1.js |
| distCheck | 30674 | 7 | — | 0460-statistics-1.js |
| distPdf | 30682 | 14 | — | 0460-statistics-1.js |
| distMoments | 30717 | 7 | — | 0470-statistics-2.js |
| distRange | 30724 | 8 | — | 0470-statistics-2.js |
| distExpr | 30738 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30755 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30798 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30826 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30842 | 8 | — | 0470-statistics-2.js |
| tickNum | 30850 | 1 | — | 0470-statistics-2.js |
| binStep | 30854 | 10 | — | 0470-statistics-2.js |
| statPoly | 30865 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30886 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30888 | 1 | — | 0470-statistics-2.js |
| statsNow | 30894 | 1 | — | 0470-statistics-2.js |
| statsWith | 30901 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30913 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30936 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30950 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31688 | 5 | — | 0470-statistics-2.js |
| convertPane | 31695 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31702 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32114 | 1 | — | 0480-tools-1.js |
| toolMatches | 32115 | 6 | — | 0480-tools-1.js |
| toolTexts | 32126 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32139 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32148 | 4 | — | 0480-tools-1.js |
| toolMoment | 32157 | 1 | — | 0480-tools-1.js |
| toolCopy | 32158 | 1 | — | 0480-tools-1.js |
| toolKeep | 32159 | 1 | — | 0480-tools-1.js |
| toolMemo | 32161 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32162 | 1 | — | 0480-tools-1.js |
| itApi | 32163 | 8 | — | 0480-tools-1.js |
| loadCAD | 32172 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32178 | 4 | — | 0480-tools-1.js |
| cadApi | 32182 | 12 | — | 0480-tools-1.js |
| openCAD | 32194 | 4 | — | 0480-tools-1.js |
| pickCad | 32200 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32225 | 8 | — | 0480-tools-1.js |
| cadArrived | 32233 | 26 | — | 0480-tools-1.js |
| loadAR | 32260 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32263 | 4 | — | 0480-tools-1.js |
| arApi | 32269 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32276 | 3 | — | 0480-tools-1.js |
| loadTech | 32282 | 4 | — | 0480-tools-1.js |
| jsonOf | 32286 | 1 | — | 0480-tools-1.js |
| techApi | 32287 | 23 | — | 0480-tools-1.js |
| openTech | 32310 | 3 | — | 0480-tools-1.js |
| addToolLine | 32315 | 14 | histPinned | 0480-tools-1.js |
| openToolLine | 32330 | 1 | — | 0480-tools-1.js |
| itKindOf | 32335 | 15 | — | 0480-tools-1.js |
| itWork | 32350 | 4 | — | 0480-tools-1.js |
| itPreview | 32355 | 8 | — | 0480-tools-1.js |
| itCommit | 32364 | 11 | — | 0480-tools-1.js |
| updateItBand | 32378 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32394 | 3 | — | 0480-tools-1.js |
| useTool | 32397 | 11 | — | 0480-tools-1.js |
| toolRow | 32408 | 5 | — | 0480-tools-1.js |
| openTools | 32413 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32479 | 2 | — | 0480-tools-1.js |
| PV | 32482 | 23 | — | 0480-tools-1.js |
| PHYS | 32507 | 144 | — | 0480-tools-1.js |
| sigDigits | 32652 | 8 | — | 0480-tools-1.js |
| sigRound | 32662 | 13 | — | 0480-tools-1.js |
| unitShow | 32676 | 1 | — | 0480-tools-1.js |
| supNum | 32677 | 1 | — | 0480-tools-1.js |
| unitDim | 32680 | 8 | — | 0480-tools-1.js |
| ownPut | 32690 | 7 | — | 0480-tools-1.js |
| closedExpr | 32700 | 1 | — | 0480-tools-1.js |
| physValue | 32701 | 15 | — | 0480-tools-1.js |
| physParse | 32717 | 6 | — | 0480-tools-1.js |
| physSolve | 32724 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32765 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32962 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32963 | 1 | — | 0480-tools-1.js |
| prRng | 32966 | 5 | — | 0480-tools-1.js |
| prGcd | 32971 | 1 | — | 0480-tools-1.js |
| prQ | 32972 | 1 | — | 0480-tools-1.js |
| prQtext | 32973 | 1 | — | 0480-tools-1.js |
| prPoly | 32976 | 9 | — | 0480-tools-1.js |
| prMake | 32986 | 75 | — | 0480-tools-1.js |
| prSteps | 33062 | 1 | — | 0480-tools-1.js |
| prAsk | 33063 | 6 | — | 0480-tools-1.js |
| prAnswer | 33070 | 8 | — | 0480-tools-1.js |
| prParts | 33079 | 7 | — | 0480-tools-1.js |
| prJudge | 33087 | 23 | — | 0480-tools-1.js |
| prHint | 33111 | 11 | — | 0480-tools-1.js |
| prRedo | 33122 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33123 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33124 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33128 | 2 | — | 0480-tools-1.js |
| prIsIT | 33130 | 1 | — | 0480-tools-1.js |
| prSub | 33131 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33132 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33133 | 76 | — | 0480-tools-1.js |
| prAskIT | 33209 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33235 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33247 | 18 | — | 0480-tools-1.js |
| prHintIT | 33266 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33294 | 32 | — | 0480-tools-1.js |
| itGoName | 33442 | 6 | — | 0490-tools-2.js |
| itGo | 33448 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33453 | 23 | — | 0490-tools-2.js |
| openITIndex | 33476 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33490 | 13 | — | 0490-tools-2.js |
| prPrint | 33503 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33513 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33623 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33707 | 1 | — | 0490-tools-2.js |
| cardOf | 33716 | 1 | — | 0490-tools-2.js |
| levelName | 33717 | 1 | — | 0490-tools-2.js |
| openLearn | 33718 | 30 | — | 0490-tools-2.js |
| cardGraph | 33749 | 34 | — | 0490-tools-2.js |
| cardExample | 33787 | 18 | — | 0490-tools-2.js |
| cardSection | 33805 | 1 | — | 0490-tools-2.js |
| symLearned | 33822 | 1 | — | 0490-tools-2.js |
| symDictInto | 33823 | 26 | — | 0490-tools-2.js |
| symExample | 33853 | 7 | — | 0490-tools-2.js |
| symSlider | 33861 | 25 | — | 0490-tools-2.js |
| openSymCard | 33887 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33914 | 33 | — | 0490-tools-2.js |
| openCard | 33948 | 34 | — | 0490-tools-2.js |
| autoArgs | 33983 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33993 | 27 | — | 0490-tools-2.js |
| keyWhere | 34024 | 8 | — | 0490-tools-2.js |
| howShown | 34032 | 1 | — | 0490-tools-2.js |
| howGo | 34033 | 1 | — | 0490-tools-2.js |
| howRow | 34034 | 9 | — | 0490-tools-2.js |
| cardForLine | 34044 | 24 | — | 0490-tools-2.js |
| cardKeys | 34069 | 1 | — | 0490-tools-2.js |
| cardHow | 34074 | 7 | — | 0490-tools-2.js |
| lsE | 34082 | 1 | — | 0490-tools-2.js |
| lsS | 34083 | 1 | — | 0490-tools-2.js |
| ownText | 34085 | 1 | — | 0490-tools-2.js |
| lessonFill | 34096 | 10 | — | 0490-tools-2.js |
| prHow | 34108 | 1 | — | 0490-tools-2.js |
| unitSheet | 34111 | 10 | — | 0490-tools-2.js |
| newestLine | 34124 | 1 | — | 0490-tools-2.js |
| openToolId | 34125 | 1 | — | 0490-tools-2.js |
| open3dTry | 34126 | 7 | — | 0490-tools-2.js |
| needLine | 34133 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34134 | 36 | — | 0490-tools-2.js |
| openAppCard | 34170 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34189 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34194 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34202 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34214 | 8 | — | 0500-lists.js |
| openLists | 34222 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34232 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34299 | 2 | — | 0510-result-actions.js |
| copyActs | 34301 | 1 | — | 0510-result-actions.js |
| valueSheet | 34302 | 6 | — | 0510-result-actions.js |
| resultSheet | 34316 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34329 | 7 | — | 0510-result-actions.js |
| keepResult | 34343 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34517 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34725 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34765 | 1 | — | 0520-settings.js |
| updateChips | 34766 | 14 | — | 0520-settings.js |
| fitBar | 34786 | 8 | — | 0520-settings.js |
| fitEntry | 34808 | 12 | — | 0520-settings.js |
| fieldInSight | 34821 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34831 | 10 | — | 0520-settings.js |
| precisionSheet | 34842 | 14 | — | 0520-settings.js |
| cycle | 34856 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34882 | 5 | — | 0530-about.js |
| shareApp | 34888 | 6 | — | 0530-about.js |
| sendFeedback | 34896 | 9 | — | 0530-about.js |
| openAbout | 34905 | 51 | — | 0530-about.js |
| loadLicenses | 34957 | 10 | — | 0530-about.js |
| openLicenses | 34967 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34997 | 1 | — | 0540-pro.js |
| proPrompt | 35003 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35040 | 5 | — | 0540-pro.js |
| openTerms | 35048 | 1 | — | 0540-pro.js |
| cautionLine | 35054 | 4 | — | 0540-pro.js |
| joinSentences | 35059 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35064 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35076 | 1 | — | 0540-pro.js |
| PRO_LINE | 35078 | 24 | — | 0540-pro.js |
| PRO_INFO | 35103 | 32 | — | 0540-pro.js |
| proFeatures | 35139 | 7 | — | 0540-pro.js |
| proIco | 35169 | 6 | — | 0540-pro.js |
| freeFeatures | 35176 | 6 | — | 0540-pro.js |
| openPro | 35182 | 7 | — | 0540-pro.js |
| proStrip | 35193 | 18 | — | 0540-pro.js |
| fillPro | 35211 | 78 | — | 0540-pro.js |
| buyPro | 35289 | 4 | — | 0540-pro.js |
| restorePro | 35293 | 5 | — | 0540-pro.js |
| proChanged | 35299 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35315 | 30 | — | 0550-export.js |
| plainNumber | 35350 | 4 | — | 0550-export.js |
| clearHistImport | 35362 | 4 | histImport | 0550-export.js |
| importHistory | 35366 | 6 | histImport | 0550-export.js |
| csvContext | 35387 | 6 | — | 0550-export.js |
| readContext | 35393 | 13 | — | 0550-export.js |
| mapSnapshot | 35406 | 1 | — | 0550-export.js |
| fitFormOk | 35411 | 1 | — | 0550-export.js |
| histArith | 35412 | 1 | — | 0550-export.js |
| histValueOk | 35413 | 1 | — | 0550-export.js |
| saysExact | 35416 | 1 | — | 0550-export.js |
| keptValueOk | 35417 | 1 | — | 0550-export.js |
| histDec | 35425 | 1 | — | 0550-export.js |
| histKindCell | 35433 | 1 | — | 0550-export.js |
| histValueCell | 35441 | 1 | — | 0550-export.js |
| histSolFits | 35444 | 9 | — | 0550-export.js |
| histValueFits | 35456 | 21 | — | 0550-export.js |
| histToolFromFile | 35481 | 15 | — | 0550-export.js |
| exprForm | 35500 | 1 | — | 0550-export.js |
| histKeyExpr | 35501 | 1 | — | 0550-export.js |
| histFromComma | 35503 | 7 | — | 0550-export.js |
| histFromFile | 35514 | 6 | — | 0550-export.js |
| histExprFromFile | 35523 | 4 | — | 0550-export.js |
| histMinute | 35529 | 1 | — | 0550-export.js |
| histFileSame | 35542 | 23 | — | 0550-export.js |
| histAnswerKey | 35568 | 6 | — | 0550-export.js |
| histSameLine | 35577 | 2 | — | 0550-export.js |
| renumberRead | 35583 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35598 | 6 | — | 0550-export.js |
| parseHistoryFile | 35605 | 94 | — | 0550-export.js |
| histCsvKey | 35724 | 1 | — | 0550-export.js |
| readHistoryFile | 35733 | 85 | histPinned | 0550-export.js |
| historyFileText | 35822 | 1 | — | 0550-export.js |
| exportHistory | 35825 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35856 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35861 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35869 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35879 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35885 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35894 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35912 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35942 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35965 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35972 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36007 | 7 | — | 0570-back-pause.js |
| resetKeys | 36018 | 5 | — | 0570-back-pause.js |
| resetSheet | 36023 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36048 | 12 | — | 0570-back-pause.js |
| undoReady | 36062 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36066 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36068 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36071 | 7 | — | 0570-back-pause.js |
| resetAll | 36078 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36108 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36117 | 23 | — | 0570-back-pause.js |
| defsOf | 36140 | 1 | — | 0570-back-pause.js |
| namesGone | 36142 | 10 | — | 0570-back-pause.js |
| putBackLater | 36155 | 7 | — | 0570-back-pause.js |
| lostSheet | 36164 | 10 | — | 0570-back-pause.js |
| resetUndo | 36174 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36235 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36244 | 4 | — | 0570-back-pause.js |
| plainObj | 36248 | 1 | — | 0570-back-pause.js |
| keptInner | 36250 | 1 | — | 0570-back-pause.js |
| nameOk | 36252 | 1 | — | 0570-back-pause.js |
| textOk | 36253 | 1 | — | 0570-back-pause.js |
| defVarOk | 36254 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36255 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36258 | 2 | — | 0570-back-pause.js |
| backupValue | 36261 | 57 | — | 0570-back-pause.js |
| backupCheck | 36321 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36370 | 4 | — | 0570-back-pause.js |
| utf8Size | 36395 | 10 | — | 0570-back-pause.js |
| megabytes | 36405 | 1 | — | 0570-back-pause.js |
| groupedInt | 36406 | 1 | — | 0570-back-pause.js |
| backupOver | 36408 | 35 | — | 0570-back-pause.js |
| backupData | 36444 | 24 | — | 0570-back-pause.js |
| backupExport | 36468 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36505 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36519 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36537 | 13 | — | 0570-back-pause.js |
| backupArrived | 36551 | 7 | — | 0570-back-pause.js |
| backupSheet | 36559 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36589 | 1 | — | 0570-back-pause.js |
| defineEach | 36591 | 13 | — | 0570-back-pause.js |
| backupApply | 36604 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36655 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36656 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36689 | 3 | — | 0580-boot.js |
| activeSkin | 36692 | 1 | — | 0580-boot.js |
| skinFace | 36694 | 6 | — | 0580-boot.js |
| openSettingAt | 36701 | 8 | — | 0580-boot.js |
| openThemes | 36710 | 5 | — | 0580-boot.js |
| closeSkinTip | 36720 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36721 | 21 | skinTip | 0580-boot.js |
| tellBars | 36745 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36755 | 7 | — | 0580-boot.js |
| addKeyHint | 36763 | 4 | — | 0580-boot.js |
| syncKeyHints | 36767 | 6 | — | 0580-boot.js |
| fitKeyHints | 36775 | 13 | — | 0580-boot.js |
| applyTheme | 36789 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36820 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36844 | 20 | — | 0580-boot.js |
| chooseLanguage | 36867 | 5 | — | 0580-boot.js |
| langAutoLabel | 36873 | 5 | — | 0580-boot.js |
| langAutoNote | 36878 | 1 | — | 0580-boot.js |
| setLanguage | 36879 | 25 | — | 0580-boot.js |
| boot | 36928 | 29 | — | 0580-boot.js |
| startupMark | 36962 | 8 | — | 0580-boot.js |
| startEngine | 36970 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
