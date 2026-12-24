# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,140、ページの関数の一番上の関数 1,661、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23141 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31041 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30072 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24528 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5181 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22885 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25966 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27940 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34597 | 208 | settings | 0520-settings.js |
| buildConverter | 31793 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openPlot | 13699 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16619 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25180 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21971 | 195 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9032 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 32847 | 187 | tools | 0480-tools-1.js |
| build3d | 19288 | 184 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20964 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20055 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16842 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21763 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11406 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29672 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26319 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32598 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16362 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17405 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4654 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16114 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14394 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11574 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1795 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2786 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28174 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1639 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10765 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1802 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2291 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2527 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26491 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8155 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2751 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26619 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29945 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1799 | 50 | 2 | keepLine, releaseKept |
| histSel | 1777 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1804 | 7 | 2 | liveCell, liveCellOff |
| page | 2086 | 7 | 2 | setPage, settingsChanged |
| sugData | 12523 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1779 | 5 | 2 | memAdd, memOp |
| backupTip | 36767 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1777 | 4 | 2 | closeNews, showNews |
| fromBand | 1805 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5145 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5145 | 3 | 2 | commit, commitWork |
| skinTip | 36832 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1777 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1804 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1875 | 2 | 2 | autoFold, foldKeys |
| refitT | 808 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 889 | 1 | 2 | openSettings, saveSettings |
| livePending | 1803 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5145 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11957 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12523 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35472 | 1 | 2 | clearHistImport, importHistory |
| S | 857 | 82 | 1 | openSettings |
| NF | 928 | 44 | 1 | applyNumFmt |
| commaMode | 928 | 34 | 1 | applyNumFmt |
| engineReady | 3429 | 11 | 1 | startEngine |
| ansNos | 1657 | 10 | 1 | setAnsNos |
| PRO | 1203 | 6 | 1 | proChanged |
| keysFolded | 2335 | 6 | 1 | foldKeys |
| dualKeys | 2291 | 5 | 1 | applyDualKeys |
| histTouching | 1818 | 4 | 1 | histTouchEnd |
| rpnKeys | 2246 | 4 | 1 | buildKeypad |
| digitsSeen | 27378 | 4 | 1 | digitsMark |
| histReveal | 1808 | 3 | 1 | revealHistLine |
| pinch | 1935 | 3 | 1 | bindPinch |
| engineName | 34985 | 3 | 1 | startEngine |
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
| matrixExpr | 6370 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6399 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6409 | 1 | — | 0110-giac-2.js |
| buildEquations | 6410 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6444 | 2 | — | 0110-giac-2.js |
| removeEquation | 6446 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6457 | 6 | — | 0110-giac-2.js |
| eqSide | 6464 | 5 | — | 0110-giac-2.js |
| solveExpr | 6469 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6483 | 4 | — | 0110-giac-2.js |
| closeForm | 6487 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6499 | 4 | — | 0110-giac-2.js |
| focusBox | 6506 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6515 | 11 | — | 0110-giac-2.js |
| formEnter | 6529 | 17 | — | 0110-giac-2.js |
| formChanged | 6546 | 68 | — | 0110-giac-2.js |
| revealResult | 6618 | 14 | — | 0110-giac-2.js |
| formInsert | 6633 | 17 | — | 0110-giac-2.js |
| formCalculate | 6650 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6683 | 8 | — | 0110-giac-2.js |
| formRestore | 6691 | 8 | — | 0110-giac-2.js |
| formRemember | 6700 | 19 | — | 0110-giac-2.js |
| keepDraft | 6722 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6727 | 5 | — | 0110-giac-2.js |
| formStep | 6733 | 14 | — | 0110-giac-2.js |
| formClear | 6747 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6758 | 23 | — | 0110-giac-2.js |
| matrixCells | 6782 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6792 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6805 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6822 | 11 | — | 0110-giac-2.js |
| pasteValue | 6835 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6843 | 10 | — | 0110-giac-2.js |
| pastedValues | 6854 | 12 | — | 0110-giac-2.js |
| pasteText | 6868 | 6 | — | 0110-giac-2.js |
| clipApi | 6877 | 1 | — | 0110-giac-2.js |
| clipShow | 6880 | 4 | — | 0110-giac-2.js |
| clipLook | 6884 | 8 | — | 0110-giac-2.js |
| clipPaste | 6892 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6905 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6972 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6981 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7010 | 27 | — | 0110-giac-2.js |
| parseBlock | 7037 | 17 | — | 0110-giac-2.js |
| formPaste | 7054 | 42 | — | 0110-giac-2.js |
| splitTop | 7098 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7109 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7152 | 9 | — | 0110-giac-2.js |
| hasX | 7167 | 1 | — | 0110-giac-2.js |
| r6 | 7168 | 1 | — | 0110-giac-2.js |
| eqVars | 7169 | 4 | — | 0110-giac-2.js |
| formGraphable | 7173 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7193 | 12 | — | 0110-giac-2.js |
| around | 7205 | 1 | — | 0110-giac-2.js |
| pairText | 7206 | 1 | — | 0110-giac-2.js |
| formGraph | 7207 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7291 | 11 | — | 0120-giac-3.js |
| plotSystem | 7303 | 15 | — | 0120-giac-3.js |
| matrixRows | 7329 | 15 | — | 0120-giac-3.js |
| graphRoute | 7344 | 39 | — | 0120-giac-3.js |
| graphOf | 7383 | 23 | — | 0120-giac-3.js |
| graphLabel | 7407 | 2 | — | 0120-giac-3.js |
| plottable | 7414 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7423 | 1 | — | 0120-giac-3.js |
| beforeClose | 7425 | 4 | — | 0120-giac-3.js |
| selectBox | 7431 | 17 | — | 0120-giac-3.js |
| firstPart | 7450 | 1 | — | 0120-giac-3.js |
| referenceParts | 7464 | 1 | — | 0120-giac-3.js |
| referenceText | 7465 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7466 | 1 | — | 0120-giac-3.js |
| lineRefs | 7468 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7469 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7496 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7517 | 22 | — | 0120-giac-3.js |
| putAns | 7543 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7554 | 1 | — | 0120-giac-3.js |
| isOwnName | 7565 | 1 | — | 0120-giac-3.js |
| ansApart | 7566 | 1 | — | 0120-giac-3.js |
| ansFixed | 7567 | 12 | — | 0120-giac-3.js |
| ansNot | 7579 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7593 | 1 | — | 0120-giac-3.js |
| hasConstant | 7624 | 4 | — | 0120-giac-3.js |
| rowValue | 7629 | 9 | — | 0120-giac-3.js |
| insertText | 7641 | 1 | — | 0120-giac-3.js |
| wrapValue | 7642 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7645 | 7 | — | 0120-giac-3.js |
| roundHowText | 7653 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7659 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7665 | 1 | — | 0120-giac-3.js |
| sureZeros | 7670 | 5 | — | 0120-giac-3.js |
| farFrom | 7676 | 8 | — | 0120-giac-3.js |
| halfUlp | 7685 | 1 | — | 0120-giac-3.js |
| keptValue | 7693 | 8 | — | 0120-giac-3.js |
| applyUnc | 7703 | 1 | — | 0120-giac-3.js |
| settlePM | 7708 | 1 | — | 0120-giac-3.js |
| settleUnc | 7713 | 23 | — | 0120-giac-3.js |
| pmRight | 7753 | 1 | — | 0120-giac-3.js |
| lossKind | 7754 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7769 | 1 | — | 0120-giac-3.js |
| lossFound | 7773 | 18 | — | 0120-giac-3.js |
| settleLoss | 7793 | 35 | — | 0120-giac-3.js |
| lossPreview | 7830 | 6 | — | 0120-giac-3.js |
| decParts | 7838 | 1 | — | 0120-giac-3.js |
| sigDigits | 7840 | 1 | — | 0120-giac-3.js |
| roundSig | 7842 | 1 | — | 0120-giac-3.js |
| decAgree | 7844 | 1 | — | 0120-giac-3.js |
| curPrecision | 7846 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7850 | 1 | — | 0120-giac-3.js |
| ansBack | 7866 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7884 | 1 | — | 0120-giac-3.js |
| bigGet | 7890 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7893 | 1 | — | 0120-giac-3.js |
| bigTried | 7894 | 1 | — | 0120-giac-3.js |
| hpGet | 7895 | 1 | — | 0120-giac-3.js |
| selUnc | 7899 | 5 | — | 0120-giac-3.js |
| lineUsable | 7905 | 1 | — | 0120-giac-3.js |
| refApprox | 7907 | 7 | — | 0120-giac-3.js |
| refineRefs | 7918 | 36 | — | 0120-giac-3.js |
| askExact | 7960 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7968 | 10 | — | 0120-giac-3.js |
| knowSure | 7980 | 26 | — | 0120-giac-3.js |
| sureRefs | 8007 | 6 | — | 0120-giac-3.js |
| lineAgain | 8018 | 1 | — | 0120-giac-3.js |
| ungrouped | 8019 | 1 | — | 0120-giac-3.js |
| bigExact | 8020 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8061 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8073 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8079 | 4 | — | 0120-giac-3.js |
| insertResult | 8084 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8122 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8131 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8133 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8139 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8140 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8148 | 1 | — | 0120-giac-3.js |
| renderHistory | 8156 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8195 | 4 | — | 0120-giac-3.js |
| drawOlder | 8199 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8214 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8218 | 12 | — | 0120-giac-3.js |
| historyItem | 8231 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8294 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8320 | 16 | — | 0120-giac-3.js |
| oneItems | 8342 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8343 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8344 | 11 | — | 0120-giac-3.js |
| oneLines | 8355 | 14 | — | 0120-giac-3.js |
| edgeFade | 8371 | 6 | — | 0120-giac-3.js |
| fadeSel | 8381 | 1 | — | 0120-giac-3.js |
| fadesIn | 8382 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8395 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8404 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8434 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8485 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8486 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8494 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8529 | 1 | — | 0120-giac-3.js |
| historyMenu | 8530 | 93 | — | 0120-giac-3.js |
| functionOfX | 8626 | 8 | — | 0120-giac-3.js |
| outerParens | 8635 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8654 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8713 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8723 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8733 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8746 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8750 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8762 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8764 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8777 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8780 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8800 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8806 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8807 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8814 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8844 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8845 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8849 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8867 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8985 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9032 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9221 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9283 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9315 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9336 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10450 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10464 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10467 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10473 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10474 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10491 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10495 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10496 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10508 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10518 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10580 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10620 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10749 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10791 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10798 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10799 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10811 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10812 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10813 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10814 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10820 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10846 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10854 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10920 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10962 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10971 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10980 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10989 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10999 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11013 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11029 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11034 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11046 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11047 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11049 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11052 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11058 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11071 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11072 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11074 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11081 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11099 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11110 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11115 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11129 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11145 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11152 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11160 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11161 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11210 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11212 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11256 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11274 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11282 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11303 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11304 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11317 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11333 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11367 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11381 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11388 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11389 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11401 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11406 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11566 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11576 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11594 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11603 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11624 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11630 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11651 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11657 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11667 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11682 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11714 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11719 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11758 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11788 | 4 | — | 0150-a-line-of-the.js |
| layers | 11792 | 17 | — | 0150-a-line-of-the.js |
| panel | 11811 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11856 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11929 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11937 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11958 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11963 | 14 | — | 0160-examples.js |
| runStarter | 11977 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11987 | 1 | — | 0160-examples.js |
| useExample | 12129 | 5 | — | 0160-examples.js |
| openExamples | 12134 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12168 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12208 | 7 | — | 0170-catalogs.js |
| catName | 12252 | 1 | — | 0170-catalogs.js |
| openCatalog | 12371 | 73 | — | 0170-catalogs.js |
| localName | 12449 | 6 | — | 0170-catalogs.js |
| catalogRow | 12455 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12496 | 11 | — | 0170-catalogs.js |
| useItem | 12507 | 5 | — | 0170-catalogs.js |
| unitText | 12549 | 5 | — | 0170-catalogs.js |
| loadSugData | 12554 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12561 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12589 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12605 | 15 | — | 0170-catalogs.js |
| unitsIn | 12622 | 14 | — | 0170-catalogs.js |
| unitNote | 12636 | 1 | — | 0170-catalogs.js |
| conversionChips | 12671 | 13 | — | 0170-catalogs.js |
| nameChips | 12686 | 40 | — | 0170-catalogs.js |
| unitCategory | 12727 | 4 | — | 0170-catalogs.js |
| showSuggest | 12731 | 11 | — | 0170-catalogs.js |
| applySuggest | 12743 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12764 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12806 | 62 | — | 0170-catalogs.js |
| argContext | 12874 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12892 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12928 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12956 | 1 | — | 0180-plot.js |
| topParts | 12958 | 12 | — | 0180-plot.js |
| topEquals | 12971 | 9 | — | 0180-plot.js |
| polarText | 12981 | 1 | — | 0180-plot.js |
| lineItems | 12983 | 28 | — | 0180-plot.js |
| equal2dKey | 13015 | 1 | — | 0180-plot.js |
| equal2dFor | 13016 | 9 | — | 0180-plot.js |
| plotItems | 13025 | 7 | — | 0180-plot.js |
| itemDefines | 13035 | 1 | — | 0180-plot.js |
| boxKind | 13050 | 1 | — | 0180-plot.js |
| tRange | 13052 | 1 | — | 0180-plot.js |
| sampleCurve | 13054 | 27 | — | 0180-plot.js |
| marchCells | 13083 | 48 | — | 0180-plot.js |
| gridAxis | 13131 | 1 | — | 0180-plot.js |
| computeImplicit | 13133 | 50 | — | 0180-plot.js |
| implicitWindow | 13184 | 8 | — | 0180-plot.js |
| shownExpr | 13195 | 1 | — | 0180-plot.js |
| setItems | 13196 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13236 | 1 | — | 0190-sliders.js |
| sliderLetters | 13238 | 10 | — | 0190-sliders.js |
| withSliders | 13249 | 4 | — | 0190-sliders.js |
| sliderOf | 13256 | 9 | — | 0190-sliders.js |
| sliderSet | 13265 | 5 | — | 0190-sliders.js |
| sliderValues | 13270 | 5 | — | 0190-sliders.js |
| sliderShown | 13275 | 1 | — | 0190-sliders.js |
| sliderBox | 13278 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13406 | 22 | — | 0190-sliders.js |
| sliderGif | 13430 | 39 | — | 0190-sliders.js |
| frameWithBand | 13470 | 12 | — | 0190-sliders.js |
| closedCurve | 13484 | 6 | — | 0190-sliders.js |
| selfCrossings | 13496 | 35 | — | 0190-sliders.js |
| crossesItself | 13531 | 38 | — | 0190-sliders.js |
| overlapShare | 13572 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13608 | 1 | — | 0190-sliders.js |
| curveValue | 13609 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13625 | 23 | — | 0190-sliders.js |
| computeCurves | 13648 | 12 | — | 0190-sliders.js |
| curvesBox | 13661 | 8 | — | 0190-sliders.js |
| drawCurves | 13669 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13689 | 10 | — | 0190-sliders.js |
| openPlot | 13699 | 204 | — | 0190-sliders.js |
| openPlotWith | 13911 | 30 | — | 0190-sliders.js |
| askEngine | 13946 | 4 | — | 0190-sliders.js |
| askNumber | 13955 | 4 | — | 0190-sliders.js |
| askText | 13961 | 1 | — | 0190-sliders.js |
| withoutC | 13965 | 8 | — | 0190-sliders.js |
| applyPending | 13974 | 45 | — | 0190-sliders.js |
| compute | 14019 | 98 | — | 0190-sliders.js |
| autoView | 14117 | 50 | — | 0190-sliders.js |
| ctlRoom | 14168 | 4 | — | 0190-sliders.js |
| withoutRoom | 14173 | 5 | — | 0190-sliders.js |
| gifRoom | 14179 | 5 | — | 0190-sliders.js |
| niceStep | 14184 | 6 | — | 0190-sliders.js |
| fmt | 14191 | 7 | — | 0190-sliders.js |
| gridValues | 14200 | 8 | — | 0190-sliders.js |
| viewOk | 14209 | 4 | — | 0190-sliders.js |
| draw | 14213 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14324 | 27 | — | 0190-sliders.js |
| shortValue | 14353 | 10 | — | 0190-sliders.js |
| zoom | 14363 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14394 | 134 | — | 0190-sliders.js |
| showPoint | 14528 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14554 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14602 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14603 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14608 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14624 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14628 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14629 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14644 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14673 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14683 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14704 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14756 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14760 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14761 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14763 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14767 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14778 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14789 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14799 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14825 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14841 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14862 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14869 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14876 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14895 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14913 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14915 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14928 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14955 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14957 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14962 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14975 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14983 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14985 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15005 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15028 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15034 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15041 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15060 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15091 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15103 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15116 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15118 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15123 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15129 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15130 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15132 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15133 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15140 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15151 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15179 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15247 | 62 | — | 0230-area.js |
| syncAreaBox | 15310 | 8 | — | 0230-area.js |
| setAreaOpen | 15320 | 11 | — | 0230-area.js |
| revToggled | 15333 | 11 | — | 0230-area.js |
| revFailed | 15352 | 6 | — | 0230-area.js |
| revLit | 15358 | 1 | — | 0230-area.js |
| revTo3d | 15359 | 25 | — | 0230-area.js |
| revHint | 15386 | 13 | — | 0230-area.js |
| revReady | 15401 | 7 | — | 0230-area.js |
| buildShapes | 15412 | 27 | — | 0230-area.js |
| buildShapes2d | 15439 | 1 | — | 0230-area.js |
| drawShape2d | 15442 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15454 | 23 | — | 0230-area.js |
| areaG | 15477 | 1 | — | 0230-area.js |
| areaTyped | 15481 | 1 | — | 0230-area.js |
| areaPairChanged | 15482 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15554 | 16 | — | 0230-area.js |
| findCrossings | 15574 | 35 | — | 0230-area.js |
| crossingsOver | 15612 | 12 | — | 0230-area.js |
| niceNumber | 15626 | 14 | — | 0230-area.js |
| short | 15640 | 1 | — | 0230-area.js |
| splitRoots | 15642 | 8 | — | 0230-area.js |
| computeArea | 15653 | 11 | — | 0230-area.js |
| areaNotDrawn | 15665 | 10 | — | 0230-area.js |
| areaKey | 15676 | 4 | — | 0230-area.js |
| showAreaMode | 15680 | 7 | — | 0230-area.js |
| setAreaMode | 15687 | 11 | — | 0230-area.js |
| revealArea | 15699 | 9 | — | 0230-area.js |
| computeAreaOnly | 15709 | 75 | — | 0230-area.js |
| seriesY | 15786 | 11 | — | 0230-area.js |
| drawArea | 15797 | 88 | — | 0230-area.js |
| fmtK | 15886 | 5 | — | 0230-area.js |
| revState | 15892 | 4 | — | 0230-area.js |
| revUndoable | 15896 | 12 | — | 0230-area.js |
| revRestore | 15908 | 7 | — | 0230-area.js |
| revOpen | 15916 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15935 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15936 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15938 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15943 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15955 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15958 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15973 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16007 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16014 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16022 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16043 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16053 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16057 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16112 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16114 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16252 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16279 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16362 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16508 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16540 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16553 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16569 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16570 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16572 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16584 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16597 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16604 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16608 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16619 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16825 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16842 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17007 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17025 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17028 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17052 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17072 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17079 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17104 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17117 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17183 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17296 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17331 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17344 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17374 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17396 | 1 | — | 0260-volume.js |
| shapeTo3d | 17398 | 7 | — | 0260-volume.js |
| buildVolume3d | 17405 | 143 | — | 0260-volume.js |
| volumeAuto | 17550 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17562 | 6 | — | 0260-volume.js |
| drawSphere | 17570 | 26 | — | 0260-volume.js |
| clearVolume | 17597 | 8 | — | 0260-volume.js |
| setVolumeShade | 17607 | 15 | — | 0260-volume.js |
| solidNow | 17630 | 7 | — | 0260-volume.js |
| showSolidValues | 17637 | 17 | — | 0260-volume.js |
| solidRefresh | 17655 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17660 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17667 | 30 | — | 0260-volume.js |
| volumeSetup | 17698 | 10 | — | 0260-volume.js |
| realRegion | 17718 | 10 | — | 0260-volume.js |
| findRealRegion | 17728 | 58 | — | 0260-volume.js |
| signChanges | 17787 | 9 | — | 0260-volume.js |
| polar | 17796 | 1 | — | 0260-volume.js |
| regionExpr | 17799 | 6 | — | 0260-volume.js |
| regionNumeric | 17807 | 10 | — | 0260-volume.js |
| regionDigits | 17818 | 1 | — | 0260-volume.js |
| regionExact | 17824 | 1 | — | 0260-volume.js |
| regionIntegral | 17827 | 9 | — | 0260-volume.js |
| aboutValue | 17837 | 1 | — | 0260-volume.js |
| computeVolume | 17840 | 32 | — | 0260-volume.js |
| encOffer | 17875 | 9 | — | 0260-volume.js |
| computeSurface | 17886 | 64 | — | 0260-volume.js |
| encD | 17973 | 1 | — | 0260-volume.js |
| encGrid | 17975 | 5 | — | 0260-volume.js |
| encParts | 17981 | 22 | — | 0260-volume.js |
| encEdge | 18005 | 14 | — | 0260-volume.js |
| nearSimples | 18020 | 12 | — | 0260-volume.js |
| nearSimple | 18032 | 1 | — | 0260-volume.js |
| shiftSq | 18034 | 1 | — | 0260-volume.js |
| encValues | 18036 | 1 | — | 0260-volume.js |
| encRound | 18038 | 39 | — | 0260-volume.js |
| encRect | 18079 | 33 | — | 0260-volume.js |
| encSum | 18114 | 28 | — | 0260-volume.js |
| encNumeric | 18144 | 6 | — | 0260-volume.js |
| encText | 18151 | 12 | — | 0260-volume.js |
| encExpr | 18165 | 13 | — | 0260-volume.js |
| encIntegral | 18180 | 20 | — | 0260-volume.js |
| encRegion | 18203 | 34 | — | 0260-volume.js |
| computeEnclosed | 18238 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18328 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18329 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18342 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18354 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18375 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18377 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18477 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18550 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18567 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18567 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18569 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18576 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18591 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18599 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18605 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18639 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18649 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18661 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18745 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18751 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18760 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18839 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18841 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18850 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18875 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18906 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18972 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18992 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19005 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19016 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19017 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19023 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19081 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19082 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19082 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19083 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19084 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19085 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19086 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19123 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19137 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19138 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19144 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19168 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19177 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19212 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19219 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19222 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19229 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19247 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19251 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19275 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19282 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19287 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19288 | 184 | — | 0290-3d-plot-1.js |
| zRange3d | 19473 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19486 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19536 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19544 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19560 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19594 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19612 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19613 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19620 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19626 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19638 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19643 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19658 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19677 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19698 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19748 | 10 | — | 0290-3d-plot-1.js |
| labText | 19759 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19762 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19763 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19774 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19789 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19794 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19813 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19828 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19857 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19859 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19861 | 1 | — | 0290-3d-plot-1.js |
| digits | 19863 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19873 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19877 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19884 | 29 | — | 0290-3d-plot-1.js |
| digText | 19914 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19923 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19925 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19927 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19931 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19943 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20023 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20032 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20048 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20055 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20228 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20255 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20284 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20305 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20317 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20330 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20343 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20401 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20404 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20433 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20511 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20542 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20583 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20628 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20635 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20641 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20650 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20655 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20661 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20662 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20663 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20667 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20668 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20669 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20677 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20729 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20753 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20810 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20840 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20871 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20895 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20902 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20957 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20964 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21175 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21194 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21237 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21240 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21241 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21243 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21247 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21253 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21368 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21417 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21437 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21572 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21585 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21642 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21763 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21928 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21971 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22171 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22192 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22194 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22205 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22224 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22255 | 1 | — | 0310-3d-plot-3.js |
| pp | 22257 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22260 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22267 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22277 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22284 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22322 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22362 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22370 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22377 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22407 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22409 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22416 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22433 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22447 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22522 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22637 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22707 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22736 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22789 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22814 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22873 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22885 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23137 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23141 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23924 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23937 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23958 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23989 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24209 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24210 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24212 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24221 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24222 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24224 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24227 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24228 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24234 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24245 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24246 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24259 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24292 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24306 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24326 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24349 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24373 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24394 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24409 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24429 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24455 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24465 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24489 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24502 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24528 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25065 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25071 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25073 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25092 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25150 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25154 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25160 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25168 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25180 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25386 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25389 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25392 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25393 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25394 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25420 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25427 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25439 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25448 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25468 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25491 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25497 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25501 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25520 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25558 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25602 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25636 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25638 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25639 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25645 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25647 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25659 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25672 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25684 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25695 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25714 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25727 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25749 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25756 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25768 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25773 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25818 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25846 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25861 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25898 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25966 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26186 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26211 | 14 | — | 0380-user-definitions.js |
| noteNames | 26226 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26245 | 8 | — | 0380-user-definitions.js |
| noArgument | 26254 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26255 | 27 | — | 0380-user-definitions.js |
| renameDef | 26286 | 9 | — | 0380-user-definitions.js |
| defsNow | 26296 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26302 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26318 | 1 | — | 0380-user-definitions.js |
| openDefs | 26319 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26465 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26473 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26492 | 9 | — | 0390-exchange-rates.js |
| openRates | 26501 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26535 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26545 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26546 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26555 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26566 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26576 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26620 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26641 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26653 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26666 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26679 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26680 | 28 | — | 0400-history-search-selection.js |
| selKey | 26713 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26714 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26738 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26763 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26771 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26800 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26808 | 12 | — | 0400-history-search-selection.js |
| selMore | 26820 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26893 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26898 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26910 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26911 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26927 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26936 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26961 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26986 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27000 | 7 | — | 0410-memory-keys.js |
| showMemory | 27007 | 10 | — | 0410-memory-keys.js |
| memOp | 27023 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27041 | 3 | — | 0410-memory-keys.js |
| memAdd | 27046 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27112 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27117 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27134 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27144 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27150 | 5 | — | 0420-what-is-new.js |
| closeNews | 27157 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27158 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27209 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27232 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27233 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27236 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27247 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27249 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27278 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27288 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27293 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27302 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27352 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27354 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27370 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27379 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27388 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27406 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27428 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27446 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27455 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27472 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27475 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27481 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27490 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27500 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27511 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27535 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27556 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27557 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27571 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27577 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27583 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27598 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27702 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27709 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27737 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27743 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27752 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27759 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27766 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27768 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27774 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27779 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27784 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27785 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27786 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27795 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27800 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27811 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27818 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27842 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27845 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27862 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27893 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27900 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27903 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27906 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27910 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27921 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27940 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28159 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28177 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28179 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28187 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28190 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28199 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28206 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28213 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28241 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28242 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28246 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28258 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28272 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28334 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28367 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28455 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28468 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28501 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28565 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28567 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28605 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28612 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28614 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28615 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28617 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28617 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28619 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28621 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28624 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28628 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28628 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28630 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28631 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28632 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28634 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28636 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28649 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28653 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28654 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28658 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28717 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28727 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28737 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28835 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28909 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28958 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29032 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29072 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29078 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29136 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29143 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29145 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29165 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29166 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29167 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29169 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29172 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29173 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29219 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29234 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29238 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29244 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29250 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29296 | 1 | — | 0450-conversion.js |
| fuelFrom | 29297 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29300 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29319 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29321 | 5 | — | 0460-statistics-1.js |
| statNum | 29327 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29342 | 5 | — | 0460-statistics-1.js |
| statVal | 29351 | 4 | — | 0460-statistics-1.js |
| statPlain | 29363 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29374 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29386 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29398 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29411 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29418 | 4 | — | 0460-statistics-1.js |
| statMedian | 29428 | 1 | — | 0460-statistics-1.js |
| statSum | 29432 | 5 | — | 0460-statistics-1.js |
| statOne | 29438 | 17 | — | 0460-statistics-1.js |
| allSame | 29458 | 1 | — | 0460-statistics-1.js |
| statLine | 29461 | 17 | — | 0460-statistics-1.js |
| statR2 | 29480 | 10 | — | 0460-statistics-1.js |
| statModels | 29491 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29608 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29621 | 21 | — | 0460-statistics-1.js |
| slipKey | 29670 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29672 | 155 | — | 0460-statistics-1.js |
| importDecode | 29842 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29859 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29880 | 7 | — | 0460-statistics-1.js |
| importParse | 29888 | 33 | — | 0460-statistics-1.js |
| importFailText | 29921 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29932 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29947 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30022 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30046 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30052 | 2 | — | 0460-statistics-1.js |
| noteWord | 30056 | 1 | — | 0460-statistics-1.js |
| noteUses | 30058 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30072 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30746 | 9 | — | 0460-statistics-1.js |
| DISTS | 30756 | 7 | — | 0460-statistics-1.js |
| distCheck | 30765 | 7 | — | 0460-statistics-1.js |
| distPdf | 30773 | 14 | — | 0460-statistics-1.js |
| distMoments | 30808 | 7 | — | 0470-statistics-2.js |
| distRange | 30815 | 8 | — | 0470-statistics-2.js |
| distExpr | 30829 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30846 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30889 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30917 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30933 | 8 | — | 0470-statistics-2.js |
| tickNum | 30941 | 1 | — | 0470-statistics-2.js |
| binStep | 30945 | 10 | — | 0470-statistics-2.js |
| statPoly | 30956 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30977 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30979 | 1 | — | 0470-statistics-2.js |
| statsNow | 30985 | 1 | — | 0470-statistics-2.js |
| statsWith | 30992 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31004 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31027 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31041 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31779 | 5 | — | 0470-statistics-2.js |
| convertPane | 31786 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31793 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32205 | 1 | — | 0480-tools-1.js |
| toolMatches | 32206 | 6 | — | 0480-tools-1.js |
| toolTexts | 32217 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32230 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32239 | 4 | — | 0480-tools-1.js |
| toolMoment | 32248 | 1 | — | 0480-tools-1.js |
| toolCopy | 32249 | 1 | — | 0480-tools-1.js |
| toolKeep | 32250 | 1 | — | 0480-tools-1.js |
| toolMemo | 32252 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32253 | 1 | — | 0480-tools-1.js |
| itApi | 32254 | 8 | — | 0480-tools-1.js |
| loadCAD | 32263 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32269 | 4 | — | 0480-tools-1.js |
| cadApi | 32273 | 12 | — | 0480-tools-1.js |
| openCAD | 32285 | 4 | — | 0480-tools-1.js |
| pickCad | 32291 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32316 | 8 | — | 0480-tools-1.js |
| cadArrived | 32324 | 26 | — | 0480-tools-1.js |
| loadAR | 32351 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32354 | 4 | — | 0480-tools-1.js |
| arApi | 32360 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32367 | 3 | — | 0480-tools-1.js |
| loadTech | 32373 | 4 | — | 0480-tools-1.js |
| jsonOf | 32377 | 1 | — | 0480-tools-1.js |
| techApi | 32378 | 23 | — | 0480-tools-1.js |
| openTech | 32401 | 3 | — | 0480-tools-1.js |
| addToolLine | 32406 | 14 | histPinned | 0480-tools-1.js |
| openToolLine | 32421 | 1 | — | 0480-tools-1.js |
| itKindOf | 32426 | 15 | — | 0480-tools-1.js |
| itWork | 32441 | 4 | — | 0480-tools-1.js |
| itPreview | 32446 | 8 | — | 0480-tools-1.js |
| itCommit | 32455 | 11 | — | 0480-tools-1.js |
| updateItBand | 32469 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32485 | 3 | — | 0480-tools-1.js |
| useTool | 32488 | 11 | — | 0480-tools-1.js |
| toolRow | 32499 | 5 | — | 0480-tools-1.js |
| openTools | 32504 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32570 | 2 | — | 0480-tools-1.js |
| PV | 32573 | 23 | — | 0480-tools-1.js |
| PHYS | 32598 | 144 | — | 0480-tools-1.js |
| sigDigits | 32743 | 8 | — | 0480-tools-1.js |
| sigRound | 32753 | 13 | — | 0480-tools-1.js |
| unitShow | 32767 | 1 | — | 0480-tools-1.js |
| supNum | 32768 | 1 | — | 0480-tools-1.js |
| unitDim | 32771 | 8 | — | 0480-tools-1.js |
| closedExpr | 32782 | 1 | — | 0480-tools-1.js |
| physValue | 32783 | 15 | — | 0480-tools-1.js |
| physParse | 32799 | 6 | — | 0480-tools-1.js |
| physSolve | 32806 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32847 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33042 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33043 | 1 | — | 0480-tools-1.js |
| prRng | 33046 | 5 | — | 0480-tools-1.js |
| prGcd | 33051 | 1 | — | 0480-tools-1.js |
| prQ | 33052 | 1 | — | 0480-tools-1.js |
| prQtext | 33053 | 1 | — | 0480-tools-1.js |
| prPoly | 33056 | 9 | — | 0480-tools-1.js |
| prMake | 33066 | 75 | — | 0480-tools-1.js |
| prSteps | 33142 | 1 | — | 0480-tools-1.js |
| prAsk | 33143 | 6 | — | 0480-tools-1.js |
| prAnswer | 33150 | 8 | — | 0480-tools-1.js |
| prParts | 33159 | 7 | — | 0480-tools-1.js |
| prJudge | 33167 | 23 | — | 0480-tools-1.js |
| prHint | 33191 | 11 | — | 0480-tools-1.js |
| prRedo | 33202 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33203 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33204 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33208 | 2 | — | 0480-tools-1.js |
| prIsIT | 33210 | 1 | — | 0480-tools-1.js |
| prSub | 33211 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33212 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33213 | 76 | — | 0480-tools-1.js |
| prAskIT | 33289 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33315 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33327 | 18 | — | 0480-tools-1.js |
| prHintIT | 33346 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33374 | 32 | — | 0480-tools-1.js |
| itGoName | 33522 | 6 | — | 0490-tools-2.js |
| itGo | 33528 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33533 | 23 | — | 0490-tools-2.js |
| openITIndex | 33556 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33570 | 13 | — | 0490-tools-2.js |
| prPrint | 33583 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33593 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33703 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33787 | 1 | — | 0490-tools-2.js |
| cardOf | 33796 | 1 | — | 0490-tools-2.js |
| levelName | 33797 | 1 | — | 0490-tools-2.js |
| openLearn | 33798 | 30 | — | 0490-tools-2.js |
| cardGraph | 33829 | 34 | — | 0490-tools-2.js |
| cardExample | 33867 | 18 | — | 0490-tools-2.js |
| cardSection | 33885 | 1 | — | 0490-tools-2.js |
| symLearned | 33902 | 1 | — | 0490-tools-2.js |
| symDictInto | 33903 | 26 | — | 0490-tools-2.js |
| symExample | 33933 | 7 | — | 0490-tools-2.js |
| symSlider | 33941 | 25 | — | 0490-tools-2.js |
| openSymCard | 33967 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33994 | 33 | — | 0490-tools-2.js |
| openCard | 34028 | 34 | — | 0490-tools-2.js |
| autoArgs | 34063 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34073 | 27 | — | 0490-tools-2.js |
| keyWhere | 34104 | 8 | — | 0490-tools-2.js |
| howShown | 34112 | 1 | — | 0490-tools-2.js |
| howGo | 34113 | 1 | — | 0490-tools-2.js |
| howRow | 34114 | 9 | — | 0490-tools-2.js |
| cardForLine | 34124 | 24 | — | 0490-tools-2.js |
| cardKeys | 34149 | 1 | — | 0490-tools-2.js |
| cardHow | 34154 | 7 | — | 0490-tools-2.js |
| lsE | 34162 | 1 | — | 0490-tools-2.js |
| lsS | 34163 | 1 | — | 0490-tools-2.js |
| ownText | 34165 | 1 | — | 0490-tools-2.js |
| lessonFill | 34176 | 10 | — | 0490-tools-2.js |
| prHow | 34188 | 1 | — | 0490-tools-2.js |
| unitSheet | 34191 | 10 | — | 0490-tools-2.js |
| newestLine | 34204 | 1 | — | 0490-tools-2.js |
| openToolId | 34205 | 1 | — | 0490-tools-2.js |
| open3dTry | 34206 | 7 | — | 0490-tools-2.js |
| needLine | 34213 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34214 | 36 | — | 0490-tools-2.js |
| openAppCard | 34250 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34269 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34274 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34282 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34294 | 8 | — | 0500-lists.js |
| openLists | 34302 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34312 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34379 | 2 | — | 0510-result-actions.js |
| copyActs | 34381 | 1 | — | 0510-result-actions.js |
| valueSheet | 34382 | 6 | — | 0510-result-actions.js |
| resultSheet | 34396 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34409 | 7 | — | 0510-result-actions.js |
| keepResult | 34423 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34597 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34805 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34845 | 1 | — | 0520-settings.js |
| updateChips | 34846 | 14 | — | 0520-settings.js |
| fitBar | 34866 | 8 | — | 0520-settings.js |
| fitEntry | 34888 | 12 | — | 0520-settings.js |
| fieldInSight | 34901 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34911 | 10 | — | 0520-settings.js |
| precisionOther | 34922 | 6 | — | 0520-settings.js |
| precisionSheet | 34928 | 8 | — | 0520-settings.js |
| cycle | 34936 | 7 | — | 0520-settings.js |
| quickNow | 34950 | 1 | — | 0520-settings.js |
| quickSheet | 34951 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 34973 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34995 | 5 | — | 0530-about.js |
| shareApp | 35001 | 6 | — | 0530-about.js |
| sendFeedback | 35009 | 9 | — | 0530-about.js |
| openAbout | 35018 | 51 | — | 0530-about.js |
| loadLicenses | 35070 | 10 | — | 0530-about.js |
| openLicenses | 35080 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35110 | 1 | — | 0540-pro.js |
| proPrompt | 35116 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35153 | 5 | — | 0540-pro.js |
| openTerms | 35161 | 1 | — | 0540-pro.js |
| cautionLine | 35167 | 4 | — | 0540-pro.js |
| joinSentences | 35172 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35177 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35189 | 1 | — | 0540-pro.js |
| PRO_LINE | 35191 | 24 | — | 0540-pro.js |
| PRO_INFO | 35216 | 32 | — | 0540-pro.js |
| proFeatures | 35252 | 7 | — | 0540-pro.js |
| proIco | 35282 | 6 | — | 0540-pro.js |
| freeFeatures | 35289 | 6 | — | 0540-pro.js |
| openPro | 35295 | 7 | — | 0540-pro.js |
| proStrip | 35306 | 18 | — | 0540-pro.js |
| fillPro | 35324 | 78 | — | 0540-pro.js |
| buyPro | 35402 | 4 | — | 0540-pro.js |
| restorePro | 35406 | 5 | — | 0540-pro.js |
| proChanged | 35412 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35428 | 30 | — | 0550-export.js |
| plainNumber | 35463 | 4 | — | 0550-export.js |
| clearHistImport | 35475 | 4 | histImport | 0550-export.js |
| importHistory | 35479 | 6 | histImport | 0550-export.js |
| csvContext | 35500 | 6 | — | 0550-export.js |
| readContext | 35506 | 13 | — | 0550-export.js |
| mapSnapshot | 35519 | 1 | — | 0550-export.js |
| fitFormOk | 35524 | 1 | — | 0550-export.js |
| histArith | 35525 | 1 | — | 0550-export.js |
| histValueOk | 35526 | 1 | — | 0550-export.js |
| saysExact | 35529 | 1 | — | 0550-export.js |
| keptValueOk | 35530 | 1 | — | 0550-export.js |
| histDec | 35538 | 1 | — | 0550-export.js |
| histKindCell | 35546 | 1 | — | 0550-export.js |
| histValueCell | 35554 | 1 | — | 0550-export.js |
| histSolFits | 35557 | 9 | — | 0550-export.js |
| histValueFits | 35569 | 21 | — | 0550-export.js |
| histToolFromFile | 35594 | 15 | — | 0550-export.js |
| exprForm | 35613 | 1 | — | 0550-export.js |
| histKeyExpr | 35614 | 1 | — | 0550-export.js |
| histFromComma | 35616 | 7 | — | 0550-export.js |
| histFromFile | 35627 | 6 | — | 0550-export.js |
| histExprFromFile | 35636 | 4 | — | 0550-export.js |
| histMinute | 35642 | 1 | — | 0550-export.js |
| histFileSame | 35655 | 23 | — | 0550-export.js |
| histAnswerKey | 35681 | 6 | — | 0550-export.js |
| histSameLine | 35690 | 2 | — | 0550-export.js |
| renumberRead | 35696 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35711 | 6 | — | 0550-export.js |
| parseHistoryFile | 35718 | 94 | — | 0550-export.js |
| histCsvKey | 35837 | 1 | — | 0550-export.js |
| readHistoryFile | 35846 | 85 | histPinned | 0550-export.js |
| historyFileText | 35935 | 1 | — | 0550-export.js |
| exportHistory | 35938 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35969 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35974 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35982 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35992 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35998 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36007 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36025 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36055 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36078 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36085 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36120 | 7 | — | 0570-back-pause.js |
| resetKeys | 36131 | 5 | — | 0570-back-pause.js |
| resetSheet | 36136 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36161 | 12 | — | 0570-back-pause.js |
| undoReady | 36175 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36179 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36181 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36184 | 7 | — | 0570-back-pause.js |
| resetAll | 36191 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36221 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36230 | 23 | — | 0570-back-pause.js |
| defsOf | 36253 | 1 | — | 0570-back-pause.js |
| namesGone | 36255 | 10 | — | 0570-back-pause.js |
| putBackLater | 36268 | 7 | — | 0570-back-pause.js |
| lostSheet | 36277 | 10 | — | 0570-back-pause.js |
| resetUndo | 36287 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36348 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36357 | 4 | — | 0570-back-pause.js |
| plainObj | 36361 | 1 | — | 0570-back-pause.js |
| keptInner | 36363 | 1 | — | 0570-back-pause.js |
| nameOk | 36365 | 1 | — | 0570-back-pause.js |
| textOk | 36366 | 1 | — | 0570-back-pause.js |
| defVarOk | 36367 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36368 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36371 | 2 | — | 0570-back-pause.js |
| backupValue | 36374 | 57 | — | 0570-back-pause.js |
| backupCheck | 36434 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36483 | 4 | — | 0570-back-pause.js |
| utf8Size | 36508 | 10 | — | 0570-back-pause.js |
| megabytes | 36518 | 1 | — | 0570-back-pause.js |
| groupedInt | 36519 | 1 | — | 0570-back-pause.js |
| backupOver | 36521 | 35 | — | 0570-back-pause.js |
| backupData | 36557 | 24 | — | 0570-back-pause.js |
| backupExport | 36581 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36618 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36632 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36650 | 13 | — | 0570-back-pause.js |
| backupArrived | 36664 | 7 | — | 0570-back-pause.js |
| backupSheet | 36672 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36702 | 1 | — | 0570-back-pause.js |
| defineEach | 36704 | 13 | — | 0570-back-pause.js |
| backupApply | 36717 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36768 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36769 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36802 | 3 | — | 0580-boot.js |
| activeSkin | 36805 | 1 | — | 0580-boot.js |
| skinFace | 36807 | 6 | — | 0580-boot.js |
| openSettingAt | 36814 | 8 | — | 0580-boot.js |
| openThemes | 36823 | 5 | — | 0580-boot.js |
| closeSkinTip | 36833 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36834 | 21 | skinTip | 0580-boot.js |
| tellBars | 36858 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36868 | 7 | — | 0580-boot.js |
| addKeyHint | 36876 | 4 | — | 0580-boot.js |
| syncKeyHints | 36880 | 6 | — | 0580-boot.js |
| fitKeyHints | 36888 | 13 | — | 0580-boot.js |
| applyTheme | 36902 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36933 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36957 | 20 | — | 0580-boot.js |
| chooseLanguage | 36980 | 5 | — | 0580-boot.js |
| langAutoLabel | 36986 | 5 | — | 0580-boot.js |
| langAutoNote | 36991 | 1 | — | 0580-boot.js |
| setLanguage | 36992 | 25 | — | 0580-boot.js |
| boot | 37041 | 29 | — | 0580-boot.js |
| startupMark | 37075 | 8 | — | 0580-boot.js |
| startEngine | 37083 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
