# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,025、ページの関数の一番上の関数 1,783、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24567 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32697 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31708 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25984 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5703 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33607 | 253 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24311 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27443 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29509 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14650 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36458 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18013 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26653 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23396 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9658 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20702 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34750 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22389 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21474 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18236 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23188 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12091 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31304 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27840 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18800 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34447 | 146 | tools | 0480-tools-1.js |
| revShells | 17492 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17756 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5016 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15354 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12260 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1862 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2857 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29746 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1684 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11400 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1869 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2362 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28021 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8774 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2824 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28134 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31580 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1866 | 57 | 2 | keepLine, releaseKept |
| histSel | 1844 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1871 | 8 | 2 | liveCell, liveCellOff |
| page | 2153 | 8 | 2 | setPage, settingsChanged |
| sugData | 13402 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1846 | 5 | 2 | memAdd, memOp |
| backupTip | 38646 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1844 | 4 | 2 | closeNews, showNews |
| fromBand | 1872 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5632 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5632 | 3 | 2 | commit, commitWork |
| skinTip | 38711 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1844 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1871 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1942 | 2 | 2 | autoFold, foldKeys |
| refitT | 849 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 933 | 1 | 2 | openSettings, saveSettings |
| livePending | 1870 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5632 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12749 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13402 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37349 | 1 | 2 | clearHistImport, importHistory |
| S | 898 | 81 | 1 | openSettings |
| NF | 965 | 46 | 1 | applyNumFmt |
| commaMode | 965 | 30 | 1 | applyNumFmt |
| engineReady | 3577 | 11 | 1 | startEngine |
| ansNos | 1702 | 10 | 1 | setAnsNos |
| PRO | 1244 | 6 | 1 | proChanged |
| dualKeys | 2362 | 6 | 1 | applyDualKeys |
| keysFolded | 2406 | 6 | 1 | foldKeys |
| rpnKeys | 2317 | 5 | 1 | buildKeypad |
| histTouching | 1885 | 4 | 1 | histTouchEnd |
| digitsSeen | 28931 | 4 | 1 | digitsMark |
| histReveal | 1875 | 3 | 1 | revealHistLine |
| pinch | 2002 | 3 | 1 | bindPinch |
| engineName | 36863 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1870 | 2 | 1 | showPreview |
| progEl | 2534 | 2 | 1 | progBand |
| rpnEl | 2734 | 2 | 1 | rpnPaint |
| previewTimer | 3577 | 2 | 1 | exprChanged |
| busyTimer | 5632 | 2 | 1 | commitWork |
| flashTimer | 5997 | 2 | 1 | flashRecorded |
| iRad | 15760 | 2 | 1 | computeCurveSolid |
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
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 585 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 827 | 1 | — | 0040-settings.js |
| clampText | 828 | 1 | — | 0040-settings.js |
| textFactor | 829 | 1 | — | 0040-settings.js |
| textScale | 830 | 1 | — | 0040-settings.js |
| histScale | 831 | 1 | — | 0040-settings.js |
| wrapMode | 839 | 1 | — | 0040-settings.js |
| wrapChars | 840 | 1 | — | 0040-settings.js |
| applyWrap | 841 | 5 | — | 0040-settings.js |
| applyTextSize | 850 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 866 | 5 | refitT | 0040-settings.js |
| setTextFactor | 873 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 947 | 4 | — | 0050-number-format.js |
| localeFormat | 954 | 11 | — | 0050-number-format.js |
| groupLike | 972 | 14 | — | 0050-number-format.js |
| applyNumFmt | 987 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1019 | 14 | — | 0050-number-format.js |
| isDigit | 1033 | 1 | — | 0050-number-format.js |
| ungroupDots | 1039 | 5 | — | 0050-number-format.js |
| unApart | 1047 | 1 | — | 0050-number-format.js |
| toInternal | 1048 | 12 | — | 0050-number-format.js |
| basedPoint | 1061 | 1 | — | 0050-number-format.js |
| toDisplay | 1066 | 1 | — | 0050-number-format.js |
| answerDisplay | 1068 | 1 | — | 0050-number-format.js |
| withSigns | 1069 | 7 | — | 0050-number-format.js |
| displayed | 1076 | 8 | — | 0050-number-format.js |
| mathSource | 1101 | 13 | — | 0050-number-format.js |
| commaMath | 1115 | 17 | — | 0050-number-format.js |
| decSign | 1133 | 1 | — | 0050-number-format.js |
| digitSpaces | 1145 | 27 | — | 0050-number-format.js |
| groupedRun | 1175 | 11 | — | 0050-number-format.js |
| barsProblem | 1189 | 5 | — | 0050-number-format.js |
| formatProblem | 1195 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1245 | 8 | — | 0060-pro.js |
| proOffered | 1253 | 1 | — | 0060-pro.js |
| hasPro | 1254 | 1 | — | 0060-pro.js |
| proGate | 1325 | 6 | — | 0060-pro.js |
| maxPrecision | 1331 | 1 | — | 0060-pro.js |
| try3dLeft | 1341 | 4 | — | 0060-pro.js |
| can3d | 1345 | 1 | — | 0060-pro.js |
| may3d | 1347 | 1 | — | 0060-pro.js |
| open3dOk | 1349 | 6 | — | 0060-pro.js |
| startTry3d | 1355 | 6 | — | 0060-pro.js |
| endTry3d | 1362 | 7 | — | 0060-pro.js |
| showTry3d | 1369 | 1 | — | 0060-pro.js |
| trycadLeft | 1374 | 1 | — | 0060-pro.js |
| trycadMark | 1378 | 1 | — | 0060-pro.js |
| trycadWasOn | 1379 | 1 | — | 0060-pro.js |
| cadOk | 1380 | 12 | — | 0060-pro.js |
| endTrycad | 1392 | 6 | — | 0060-pro.js |
| left3d | 1400 | 6 | — | 0060-pro.js |
| reviewApi | 1430 | 4 | — | 0060-pro.js |
| reviewRec | 1434 | 1 | — | 0060-pro.js |
| installTime | 1442 | 6 | — | 0060-pro.js |
| reviewWhy | 1449 | 22 | — | 0060-pro.js |
| reviewMoment | 1472 | 6 | — | 0060-pro.js |
| askReview | 1478 | 6 | — | 0060-pro.js |
| reviewNote | 1484 | 1 | — | 0060-pro.js |
| noteUse | 1490 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1495 | 9 | — | 0060-pro.js |
| reviewDone | 1505 | 7 | — | 0060-pro.js |
| decimalsOnly | 1519 | 1 | — | 0060-pro.js |
| withFraction | 1521 | 1 | — | 0060-pro.js |
| optsFor | 1522 | 4 | — | 0060-pro.js |
| addNotes | 1529 | 4 | — | 0060-pro.js |
| exactBeside | 1536 | 4 | — | 0060-pro.js |
| plainerForms | 1540 | 18 | — | 0060-pro.js |
| engineOpts | 1558 | 7 | — | 0060-pro.js |
| timeLimit | 1589 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1607 | 14 | — | 0070-history.js |
| histLineCheck | 1649 | 16 | — | 0070-history.js |
| validAnsNo | 1665 | 1 | — | 0070-history.js |
| histNoOf | 1683 | 1 | — | 0070-history.js |
| numberLines | 1686 | 6 | histNo | 0070-history.js |
| ansSkip | 1701 | 1 | — | 0070-history.js |
| setAnsNos | 1710 | 4 | ansNos | 0070-history.js |
| ansOf | 1716 | 13 | — | 0070-history.js |
| ansFollowHistory | 1731 | 9 | — | 0070-history.js |
| ansOfNow | 1741 | 7 | — | 0070-history.js |
| keepAsAns | 1750 | 15 | — | 0070-history.js |
| ansAgain | 1765 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1788 | 6 | — | 0070-history.js |
| ansNowAt | 1795 | 6 | — | 0070-history.js |
| toAsk | 1816 | 1 | — | 0070-history.js |
| askUses | 1817 | 16 | — | 0070-history.js |
| saveHistoryNow | 1834 | 1 | — | 0070-history.js |
| trimHistory | 1837 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1896 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1902 | 1 | — | 0080-elements-1.js |
| histUser | 1903 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1904 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1930 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1945 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1956 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1978 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1984 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2003 | 1 | — | 0080-elements-1.js |
| pinchApply | 2006 | 9 | — | 0080-elements-1.js |
| freezeLong | 2019 | 9 | — | 0080-elements-1.js |
| thawLong | 2028 | 1 | — | 0080-elements-1.js |
| bindPinch | 2029 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2139 | 1 | — | 0080-elements-1.js |
| makeKey | 2178 | 46 | — | 0080-elements-1.js |
| bindPress | 2227 | 25 | — | 0080-elements-1.js |
| openVarPop | 2255 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2267 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2273 | 1 | — | 0080-elements-1.js |
| symPage | 2277 | 23 | — | 0080-elements-1.js |
| symFields | 2301 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2318 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2364 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2387 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2388 | 12 | — | 0080-elements-1.js |
| foldKeys | 2407 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2423 | 35 | — | 0080-elements-1.js |
| setPage | 2458 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2471 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2484 | 9 | — | 0080-elements-1.js |
| progOn | 2504 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2505 | 4 | — | 0080-elements-1.js |
| progType | 2510 | 7 | — | 0080-elements-1.js |
| progInt | 2518 | 5 | — | 0080-elements-1.js |
| progParts | 2523 | 11 | — | 0080-elements-1.js |
| progBand | 2535 | 10 | progEl | 0080-elements-1.js |
| progSave | 2545 | 1 | — | 0080-elements-1.js |
| rpnClean | 2561 | 10 | — | 0080-elements-1.js |
| rpnItem | 2572 | 8 | — | 0080-elements-1.js |
| rpnLine | 2581 | 1 | — | 0080-elements-1.js |
| rpnFill | 2583 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2590 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2597 | 1 | — | 0080-elements-1.js |
| rpnSave | 2599 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2600 | 1 | — | 0080-elements-1.js |
| rpnKey | 2604 | 7 | — | 0080-elements-1.js |
| rpnArg | 2614 | 14 | — | 0080-elements-1.js |
| rpnWork | 2631 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2641 | 1 | — | 0080-elements-1.js |
| rpnTake | 2642 | 16 | — | 0080-elements-1.js |
| rpnOp | 2658 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2683 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2694 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2705 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2711 | 7 | — | 0080-elements-1.js |
| rpnShown | 2722 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2735 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2764 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2767 | 6 | — | 0080-elements-1.js |
| progRefresh | 2774 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2779 | 37 | — | 0080-elements-1.js |
| offerUndo | 2825 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2830 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2848 | 6 | — | 0080-elements-1.js |
| nfOpts | 2858 | 1 | — | 0080-elements-1.js |
| tgt | 2862 | 1 | — | 0080-elements-1.js |
| boxed | 2862 | 1 | — | 0080-elements-1.js |
| targetChanged | 2865 | 1 | — | 0080-elements-1.js |
| boxSelected | 2867 | 1 | — | 0080-elements-1.js |
| stepOver | 2869 | 1 | — | 0080-elements-1.js |
| insert | 2870 | 34 | — | 0080-elements-1.js |
| naturalKey | 2909 | 17 | — | 0080-elements-1.js |
| naturalMove | 2928 | 11 | — | 0080-elements-1.js |
| mlOn | 2947 | 1 | — | 0080-elements-1.js |
| mlSetup | 2958 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2989 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2991 | 1 | — | 0080-elements-1.js |
| mlFromField | 2995 | 22 | — | 0080-elements-1.js |
| mlPlain | 3017 | 5 | — | 0080-elements-1.js |
| mlChanged | 3024 | 9 | — | 0080-elements-1.js |
| mlText | 3033 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3034 | 2 | — | 0080-elements-1.js |
| mlWords | 3037 | 5 | — | 0080-elements-1.js |
| mlInsert | 3043 | 14 | — | 0080-elements-1.js |
| mlAction | 3058 | 8 | — | 0080-elements-1.js |
| action | 3066 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3156 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3275 | 14 | — | 0080-elements-1.js |
| autosize | 3289 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3311 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3318 | 15 | — | 0080-elements-1.js |
| revealX | 3333 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3356 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3391 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3392 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3428 | 1 | — | 0086-key-modes.js |
| kmParen | 3430 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3436 | 5 | — | 0086-key-modes.js |
| kmBuild | 3441 | 12 | — | 0086-key-modes.js |
| firstModes | 3454 | 5 | — | 0086-key-modes.js |
| kmTitle | 3459 | 1 | — | 0086-key-modes.js |
| kmChoose | 3460 | 5 | — | 0086-key-modes.js |
| kmSet | 3465 | 4 | — | 0086-key-modes.js |
| kmSync | 3470 | 23 | — | 0086-key-modes.js |
| kmLeave | 3494 | 1 | — | 0086-key-modes.js |
| focusExpr | 3495 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3509 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3528 | 9 | — | 0090-elements-2.js |
| givenExpr | 3544 | 23 | — | 0090-elements-2.js |
| normalizeField | 3567 | 7 | — | 0090-elements-2.js |
| noteField | 3584 | 9 | — | 0090-elements-2.js |
| stepField | 3593 | 13 | — | 0090-elements-2.js |
| syncTyping | 3608 | 1 | — | 0090-elements-2.js |
| exprChanged | 3609 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3630 | 1 | — | 0090-elements-2.js |
| asRead | 3631 | 1 | — | 0090-elements-2.js |
| treeProblem | 3633 | 23 | — | 0090-elements-2.js |
| isOpen | 3657 | 1 | — | 0090-elements-2.js |
| updateMathView | 3661 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3694 | 9 | — | 0090-elements-2.js |
| mathMarks | 3706 | 9 | — | 0090-elements-2.js |
| naturalSource | 3719 | 8 | — | 0090-elements-2.js |
| revealAt | 3727 | 10 | — | 0090-elements-2.js |
| revealIn | 3738 | 5 | — | 0090-elements-2.js |
| inputNotes | 3788 | 72 | — | 0090-elements-2.js |
| withNotes | 3862 | 10 | — | 0090-elements-2.js |
| previewFor | 3874 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3899 | 9 | — | 0090-elements-2.js |
| previewRefs | 3911 | 9 | — | 0090-elements-2.js |
| runPreview | 3920 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3959 | 17 | — | 0090-elements-2.js |
| resultOf | 3978 | 1 | — | 0090-elements-2.js |
| shownText | 3979 | 6 | — | 0090-elements-2.js |
| displayResult | 3985 | 7 | — | 0090-elements-2.js |
| copyResultText | 3994 | 5 | — | 0090-elements-2.js |
| latexOf | 4002 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4036 | 20 | — | 0090-elements-2.js |
| ungroupText | 4058 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4064 | 4 | — | 0090-elements-2.js |
| resultText | 4068 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4079 | 40 | — | 0090-elements-2.js |
| supText | 4132 | 1 | — | 0090-elements-2.js |
| topApprox | 4134 | 13 | — | 0090-elements-2.js |
| answerWords | 4150 | 6 | — | 0090-elements-2.js |
| resultLines | 4157 | 7 | — | 0090-elements-2.js |
| hasUnits | 4165 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4171 | 7 | — | 0090-elements-2.js |
| numberNodes | 4181 | 41 | — | 0090-elements-2.js |
| plainInto | 4223 | 14 | — | 0090-elements-2.js |
| groupText | 4243 | 14 | — | 0090-elements-2.js |
| mathWords | 4261 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4325 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4356 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4393 | 7 | — | 0090-elements-2.js |
| showResult | 4400 | 20 | — | 0090-elements-2.js |
| showReply | 4420 | 1 | — | 0090-elements-2.js |
| fitLines | 4423 | 33 | — | 0090-elements-2.js |
| isMathWord | 4459 | 1 | — | 0090-elements-2.js |
| mathResult | 4462 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4673 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4674 | 6 | — | 0090-elements-2.js |
| argName | 4760 | 8 | — | 0090-elements-2.js |
| argNames | 4768 | 1 | — | 0090-elements-2.js |
| kindText | 4769 | 7 | — | 0090-elements-2.js |
| localMessage | 4778 | 16 | — | 0090-elements-2.js |
| sayable | 4802 | 1 | — | 0090-elements-2.js |
| POLE | 4803 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4804 | 1 | — | 0090-elements-2.js |
| typedCall | 4806 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4810 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4821 | 1 | — | 0100-giac-1.js |
| casKind | 4825 | 4 | — | 0100-giac-1.js |
| lateReply | 4829 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4831 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4844 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4845 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4855 | 7 | — | 0100-giac-1.js |
| casHint | 4863 | 13 | — | 0100-giac-1.js |
| casLoad | 4879 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4883 | 9 | — | 0100-giac-1.js |
| casFailText | 4894 | 1 | — | 0100-giac-1.js |
| casPlain | 4901 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4902 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4907 | 6 | — | 0100-giac-1.js |
| casChecks | 4916 | 1 | — | 0100-giac-1.js |
| casSame | 4917 | 1 | — | 0100-giac-1.js |
| casClose | 4917 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4918 | 1 | — | 0100-giac-1.js |
| casCheck | 4918 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4925 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4955 | 21 | — | 0100-giac-1.js |
| casAngled | 4981 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4987 | 16 | — | 0100-giac-1.js |
| casSigned | 5006 | 9 | — | 0100-giac-1.js |
| casTry | 5016 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5164 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5187 | 64 | — | 0100-giac-1.js |
| whyNone | 5252 | 6 | — | 0100-giac-1.js |
| topArgs | 5259 | 10 | — | 0100-giac-1.js |
| orderNote | 5271 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5274 | 1 | — | 0100-giac-1.js |
| engineForm | 5275 | 1 | — | 0100-giac-1.js |
| exactAgain | 5286 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5297 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5335 | 15 | — | 0100-giac-1.js |
| quantityName | 5350 | 1 | — | 0100-giac-1.js |
| dimText | 5352 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5364 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5374 | 11 | — | 0100-giac-1.js |
| targetOf | 5385 | 19 | — | 0100-giac-1.js |
| dimSum | 5405 | 1 | — | 0100-giac-1.js |
| powersOf | 5406 | 1 | — | 0100-giac-1.js |
| sourceOf | 5408 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5427 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5428 | 1 | — | 0100-giac-1.js |
| otherKind | 5429 | 1 | — | 0100-giac-1.js |
| nearKind | 5432 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5482 | 25 | — | 0100-giac-1.js |
| showPreview | 5515 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5527 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5528 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5529 | 39 | — | 0100-giac-1.js |
| inchHint | 5571 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5585 | 1 | — | 0100-giac-1.js |
| symbolNote | 5588 | 21 | — | 0100-giac-1.js |
| inNote | 5610 | 4 | — | 0100-giac-1.js |
| inchNote | 5614 | 10 | — | 0100-giac-1.js |
| cutMessage | 5625 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5647 | 1 | — | 0100-giac-1.js |
| fieldStep | 5648 | 1 | — | 0100-giac-1.js |
| later | 5649 | 1 | — | 0100-giac-1.js |
| waits | 5650 | 1 | — | 0100-giac-1.js |
| commit | 5671 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5690 | 7 | — | 0100-giac-1.js |
| exactCame | 5700 | 3 | — | 0100-giac-1.js |
| commitWork | 5703 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5989 | 1 | — | 0100-giac-1.js |
| keptStale | 5990 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5994 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5998 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6008 | 12 | — | 0100-giac-1.js |
| keepLine | 6020 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6061 | 20 | — | 0100-giac-1.js |
| releaseKept | 6083 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6115 | 1 | — | 0100-giac-1.js |
| keptCut | 6122 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6173 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6198 | 14 | defCount | 0100-giac-1.js |
| saveArgs | 6230 | 16 | — | 0100-giac-1.js |
| definitionMade | 6246 | 27 | — | 0100-giac-1.js |
| setInput | 6273 | 12 | — | 0100-giac-1.js |
| hasAns | 6291 | 1 | — | 0110-giac-2.js |
| ansResolved | 6292 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6313 | 7 | — | 0110-giac-2.js |
| announce | 6345 | 7 | — | 0110-giac-2.js |
| formBoxes | 6378 | 1 | — | 0110-giac-2.js |
| cfRow | 6380 | 1 | — | 0110-giac-2.js |
| cfCol | 6381 | 1 | — | 0110-giac-2.js |
| cfOp | 6382 | 1 | — | 0110-giac-2.js |
| cfBig | 6383 | 1 | — | 0110-giac-2.js |
| cfT | 6384 | 1 | — | 0110-giac-2.js |
| cfLbl | 6385 | 1 | — | 0110-giac-2.js |
| textWidth | 6485 | 1 | — | 0110-giac-2.js |
| cfTeX | 6487 | 1 | — | 0110-giac-2.js |
| renderTeX | 6488 | 4 | — | 0110-giac-2.js |
| scanBox | 6496 | 11 | — | 0110-giac-2.js |
| boxText | 6508 | 5 | — | 0110-giac-2.js |
| asUnknown | 6516 | 5 | — | 0110-giac-2.js |
| formUnknown | 6524 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6526 | 9 | — | 0110-giac-2.js |
| formVar | 6536 | 5 | — | 0110-giac-2.js |
| formValue | 6541 | 10 | — | 0110-giac-2.js |
| eqNames | 6552 | 4 | — | 0110-giac-2.js |
| countEq | 6556 | 1 | — | 0110-giac-2.js |
| formProblems | 6558 | 36 | — | 0110-giac-2.js |
| formMissing | 6595 | 9 | — | 0110-giac-2.js |
| openForm | 6605 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6728 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6790 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6814 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6864 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6868 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6903 | 7 | — | 0110-giac-2.js |
| showCellPos | 6910 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6915 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6944 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6954 | 1 | — | 0110-giac-2.js |
| buildEquations | 6955 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6989 | 2 | — | 0110-giac-2.js |
| removeEquation | 6991 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7002 | 6 | — | 0110-giac-2.js |
| eqSide | 7009 | 5 | — | 0110-giac-2.js |
| solveExpr | 7014 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7028 | 4 | — | 0110-giac-2.js |
| closeForm | 7032 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7044 | 4 | — | 0110-giac-2.js |
| focusBox | 7051 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7060 | 11 | — | 0110-giac-2.js |
| formEnter | 7074 | 17 | — | 0110-giac-2.js |
| formChanged | 7091 | 68 | — | 0110-giac-2.js |
| revealResult | 7163 | 14 | — | 0110-giac-2.js |
| formInsert | 7178 | 17 | — | 0110-giac-2.js |
| formCalculate | 7195 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7228 | 8 | — | 0110-giac-2.js |
| formRestore | 7236 | 8 | — | 0110-giac-2.js |
| formRemember | 7245 | 19 | — | 0110-giac-2.js |
| keepDraft | 7267 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7272 | 5 | — | 0110-giac-2.js |
| formStep | 7278 | 14 | — | 0110-giac-2.js |
| formClear | 7292 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7303 | 23 | — | 0110-giac-2.js |
| matrixCells | 7327 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7337 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7350 | 8 | — | 0110-giac-2.js |
| tableIn | 7367 | 18 | — | 0110-giac-2.js |
| splitRow | 7385 | 1 | — | 0110-giac-2.js |
| pasteValue | 7401 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7409 | 10 | — | 0110-giac-2.js |
| pastedValues | 7420 | 7 | — | 0110-giac-2.js |
| pastedCells | 7428 | 8 | — | 0110-giac-2.js |
| pasteText | 7438 | 6 | — | 0110-giac-2.js |
| clipApi | 7447 | 1 | — | 0110-giac-2.js |
| clipShow | 7450 | 4 | — | 0110-giac-2.js |
| clipLook | 7454 | 8 | — | 0110-giac-2.js |
| clipPaste | 7462 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7475 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7544 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7553 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7582 | 27 | — | 0110-giac-2.js |
| parseBlock | 7610 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7624 | 21 | — | 0110-giac-2.js |
| formPaste | 7645 | 28 | — | 0110-giac-2.js |
| splitTop | 7675 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7686 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7729 | 9 | — | 0110-giac-2.js |
| hasX | 7744 | 1 | — | 0110-giac-2.js |
| r6 | 7745 | 1 | — | 0110-giac-2.js |
| eqVars | 7746 | 4 | — | 0110-giac-2.js |
| formGraphable | 7750 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7770 | 12 | — | 0110-giac-2.js |
| around | 7782 | 1 | — | 0110-giac-2.js |
| pairText | 7783 | 1 | — | 0110-giac-2.js |
| formGraph | 7784 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7868 | 11 | — | 0120-giac-3.js |
| plotSystem | 7880 | 15 | — | 0120-giac-3.js |
| matrixRows | 7906 | 15 | — | 0120-giac-3.js |
| graphRoute | 7921 | 39 | — | 0120-giac-3.js |
| graphOf | 7960 | 23 | — | 0120-giac-3.js |
| graphLabel | 7984 | 2 | — | 0120-giac-3.js |
| plottable | 7991 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8000 | 1 | — | 0120-giac-3.js |
| beforeClose | 8002 | 4 | — | 0120-giac-3.js |
| selectBox | 8008 | 17 | — | 0120-giac-3.js |
| firstPart | 8027 | 1 | — | 0120-giac-3.js |
| referenceParts | 8041 | 1 | — | 0120-giac-3.js |
| referenceText | 8042 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8043 | 1 | — | 0120-giac-3.js |
| lineRefs | 8045 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8046 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8073 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8095 | 1 | — | 0120-giac-3.js |
| asValue | 8098 | 1 | — | 0120-giac-3.js |
| refsPut | 8100 | 23 | — | 0120-giac-3.js |
| putAns | 8129 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8140 | 1 | — | 0120-giac-3.js |
| isOwnName | 8151 | 1 | — | 0120-giac-3.js |
| ansApart | 8152 | 1 | — | 0120-giac-3.js |
| ansFixed | 8153 | 12 | — | 0120-giac-3.js |
| ansNot | 8165 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8179 | 1 | — | 0120-giac-3.js |
| hasConstant | 8212 | 4 | — | 0120-giac-3.js |
| rowValue | 8217 | 9 | — | 0120-giac-3.js |
| insertText | 8230 | 1 | — | 0120-giac-3.js |
| wrapValue | 8231 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8234 | 7 | — | 0120-giac-3.js |
| roundHowText | 8242 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8248 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8254 | 1 | — | 0120-giac-3.js |
| sureZeros | 8259 | 5 | — | 0120-giac-3.js |
| farFrom | 8265 | 8 | — | 0120-giac-3.js |
| halfUlp | 8274 | 1 | — | 0120-giac-3.js |
| keptValue | 8282 | 10 | — | 0120-giac-3.js |
| applyUnc | 8294 | 1 | — | 0120-giac-3.js |
| settlePM | 8299 | 1 | — | 0120-giac-3.js |
| settleUnc | 8304 | 23 | — | 0120-giac-3.js |
| pmRight | 8344 | 1 | — | 0120-giac-3.js |
| lossKind | 8345 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8360 | 1 | — | 0120-giac-3.js |
| lossFound | 8364 | 18 | — | 0120-giac-3.js |
| settleLoss | 8384 | 35 | — | 0120-giac-3.js |
| lossPreview | 8421 | 6 | — | 0120-giac-3.js |
| decParts | 8429 | 1 | — | 0120-giac-3.js |
| sigDigits | 8431 | 1 | — | 0120-giac-3.js |
| roundSig | 8433 | 1 | — | 0120-giac-3.js |
| decAgree | 8435 | 1 | — | 0120-giac-3.js |
| curPrecision | 8437 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8441 | 1 | — | 0120-giac-3.js |
| ansBack | 8457 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8475 | 1 | — | 0120-giac-3.js |
| bigGet | 8481 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8484 | 1 | — | 0120-giac-3.js |
| bigTried | 8485 | 1 | — | 0120-giac-3.js |
| hpGet | 8486 | 1 | — | 0120-giac-3.js |
| selUnc | 8490 | 5 | — | 0120-giac-3.js |
| lineUsable | 8496 | 1 | — | 0120-giac-3.js |
| refApprox | 8498 | 7 | — | 0120-giac-3.js |
| refineRefs | 8509 | 36 | — | 0120-giac-3.js |
| askExact | 8555 | 8 | — | 0120-giac-3.js |
| askValue | 8563 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8573 | 23 | — | 0120-giac-3.js |
| knowSure | 8598 | 26 | — | 0120-giac-3.js |
| sureRefs | 8625 | 6 | — | 0120-giac-3.js |
| lineAgain | 8636 | 1 | — | 0120-giac-3.js |
| ungrouped | 8637 | 1 | — | 0120-giac-3.js |
| bigExact | 8638 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8679 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8691 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8697 | 4 | — | 0120-giac-3.js |
| insertResult | 8702 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8741 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8750 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8752 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8758 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8759 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8767 | 1 | — | 0120-giac-3.js |
| renderHistory | 8775 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8814 | 4 | — | 0120-giac-3.js |
| drawOlder | 8818 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8833 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8837 | 12 | — | 0120-giac-3.js |
| historyItem | 8850 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8913 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8939 | 16 | — | 0120-giac-3.js |
| oneItems | 8962 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8963 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8964 | 11 | — | 0120-giac-3.js |
| oneLines | 8975 | 14 | — | 0120-giac-3.js |
| edgeFade | 8991 | 6 | — | 0120-giac-3.js |
| fadeSel | 9001 | 1 | — | 0120-giac-3.js |
| fadesIn | 9002 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9015 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9027 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9058 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9110 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9111 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9119 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9154 | 1 | — | 0120-giac-3.js |
| historyMenu | 9155 | 93 | — | 0120-giac-3.js |
| functionOfX | 9251 | 8 | — | 0120-giac-3.js |
| outerParens | 9260 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9279 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9338 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9348 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9358 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9371 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9376 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9388 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9390 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9403 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9406 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9426 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9432 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9433 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9440 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9470 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9471 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9475 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9493 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9611 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9658 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9849 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9911 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9946 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9967 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11081 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11095 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11098 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11104 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11105 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11122 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11126 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11127 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11139 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11149 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11211 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11251 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11384 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11426 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11433 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11434 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11446 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11447 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11448 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11449 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11455 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11481 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11495 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11502 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11518 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11586 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11628 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11637 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11646 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11655 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11665 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11681 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11689 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11695 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11711 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11716 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11728 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11729 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11731 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11734 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11740 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11753 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11754 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11756 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11763 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11781 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11792 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11797 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11811 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11827 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11834 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11842 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11843 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11892 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11894 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11941 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11959 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11967 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11988 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11989 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 12002 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12018 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12052 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12066 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12073 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12074 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12086 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12091 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12252 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12262 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12280 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12289 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12310 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12316 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12337 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12343 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12353 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12368 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12400 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12405 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12444 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12474 | 4 | — | 0150-a-line-of-the.js |
| layers | 12478 | 17 | — | 0150-a-line-of-the.js |
| panel | 12497 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12542 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12617 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12625 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12642 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12693 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12723 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12750 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12755 | 14 | — | 0160-examples.js |
| runStarter | 12769 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12779 | 1 | — | 0160-examples.js |
| useExample | 12921 | 4 | — | 0160-examples.js |
| openExamples | 12925 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12961 | 8 | — | 0170-catalogs.js |
| readCatalog | 12969 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13023 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13031 | 7 | — | 0170-catalogs.js |
| catName | 13079 | 1 | — | 0170-catalogs.js |
| openCatalog | 13241 | 68 | — | 0170-catalogs.js |
| localName | 13314 | 8 | — | 0170-catalogs.js |
| catalogRow | 13322 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13362 | 6 | — | 0170-catalogs.js |
| argSep | 13370 | 1 | — | 0170-catalogs.js |
| syntaxText | 13371 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13382 | 4 | — | 0170-catalogs.js |
| useItem | 13386 | 5 | — | 0170-catalogs.js |
| unitText | 13429 | 5 | — | 0170-catalogs.js |
| loadSugData | 13434 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13441 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13469 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13485 | 15 | — | 0170-catalogs.js |
| unitsIn | 13502 | 14 | — | 0170-catalogs.js |
| unitNote | 13516 | 1 | — | 0170-catalogs.js |
| conversionChips | 13544 | 13 | — | 0170-catalogs.js |
| nameChips | 13559 | 40 | — | 0170-catalogs.js |
| unitCategory | 13600 | 4 | — | 0170-catalogs.js |
| showSuggest | 13604 | 11 | — | 0170-catalogs.js |
| applySuggest | 13616 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13643 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13685 | 62 | — | 0170-catalogs.js |
| argContext | 13753 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13771 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13808 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13840 | 1 | — | 0180-plot.js |
| topParts | 13842 | 12 | — | 0180-plot.js |
| topEquals | 13855 | 9 | — | 0180-plot.js |
| polarText | 13865 | 1 | — | 0180-plot.js |
| lineItems | 13867 | 28 | — | 0180-plot.js |
| equal2dKey | 13899 | 1 | — | 0180-plot.js |
| equal2dFor | 13900 | 9 | — | 0180-plot.js |
| plotItems | 13909 | 7 | — | 0180-plot.js |
| itemDefines | 13919 | 1 | — | 0180-plot.js |
| boxKind | 13934 | 1 | — | 0180-plot.js |
| tRange | 13936 | 1 | — | 0180-plot.js |
| sampleCurve | 13938 | 28 | — | 0180-plot.js |
| marchCells | 13968 | 48 | — | 0180-plot.js |
| gridAxis | 14016 | 1 | — | 0180-plot.js |
| computeImplicit | 14018 | 50 | — | 0180-plot.js |
| implicitWindow | 14069 | 8 | — | 0180-plot.js |
| shownExpr | 14080 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14092 | 1 | — | 0190-sliders.js |
| fkLetters | 14095 | 4 | — | 0190-sliders.js |
| sliderLetters | 14099 | 10 | — | 0190-sliders.js |
| withSliders | 14110 | 4 | — | 0190-sliders.js |
| sliderOf | 14117 | 9 | — | 0190-sliders.js |
| sliderSet | 14126 | 5 | — | 0190-sliders.js |
| sliderValues | 14131 | 5 | — | 0190-sliders.js |
| sliderShown | 14136 | 1 | — | 0190-sliders.js |
| sliderBox | 14139 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14267 | 22 | — | 0190-sliders.js |
| sliderGif | 14291 | 39 | — | 0190-sliders.js |
| frameWithBand | 14331 | 12 | — | 0190-sliders.js |
| closedCurve | 14345 | 6 | — | 0190-sliders.js |
| selfCrossings | 14357 | 35 | — | 0190-sliders.js |
| crossesItself | 14392 | 40 | — | 0190-sliders.js |
| polarCover | 14441 | 42 | — | 0190-sliders.js |
| overlapShare | 14483 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14523 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14554 | 1 | — | 0190-sliders.js |
| curveValue | 14555 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14576 | 23 | — | 0190-sliders.js |
| computeCurves | 14599 | 12 | — | 0190-sliders.js |
| curvesBox | 14612 | 8 | — | 0190-sliders.js |
| drawCurves | 14620 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14640 | 10 | — | 0190-sliders.js |
| openPlot | 14650 | 213 | — | 0190-sliders.js |
| openPlotWith | 14871 | 30 | — | 0190-sliders.js |
| askEngine | 14906 | 4 | — | 0190-sliders.js |
| askNumber | 14915 | 4 | — | 0190-sliders.js |
| askText | 14921 | 1 | — | 0190-sliders.js |
| withoutC | 14925 | 8 | — | 0190-sliders.js |
| applyPending | 14934 | 45 | — | 0190-sliders.js |
| compute | 14979 | 98 | — | 0190-sliders.js |
| autoView | 15077 | 50 | — | 0190-sliders.js |
| ctlRoom | 15128 | 4 | — | 0190-sliders.js |
| withoutRoom | 15133 | 5 | — | 0190-sliders.js |
| gifRoom | 15139 | 5 | — | 0190-sliders.js |
| niceStep | 15144 | 6 | — | 0190-sliders.js |
| fmt | 15151 | 7 | — | 0190-sliders.js |
| gridValues | 15160 | 8 | — | 0190-sliders.js |
| viewOk | 15169 | 4 | — | 0190-sliders.js |
| draw | 15173 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15284 | 27 | — | 0190-sliders.js |
| shortValue | 15313 | 10 | — | 0190-sliders.js |
| zoom | 15323 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15354 | 134 | — | 0190-sliders.js |
| showPoint | 15488 | 22 | — | 0190-sliders.js |
| setItems | 15511 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15543 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15591 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15592 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15597 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15613 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15617 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15618 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15633 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15662 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15672 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15697 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15758 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15763 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15764 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15766 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15770 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15781 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15792 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15802 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15828 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15846 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15870 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15882 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15891 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15894 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15896 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15904 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15924 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15947 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15955 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15957 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15971 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15997 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15999 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16005 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16020 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16028 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16030 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16050 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16073 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16079 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16086 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16108 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16139 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16145 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16155 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16187 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16207 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16209 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16219 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16237 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16245 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16252 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16269 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16281 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16294 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16296 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16301 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16307 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16308 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16310 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16311 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16318 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16328 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16336 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16388 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16393 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16401 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16416 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16448 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16517 | 65 | — | 0230-area.js |
| syncAreaBox | 16583 | 8 | — | 0230-area.js |
| setAreaOpen | 16593 | 11 | — | 0230-area.js |
| revToggled | 16606 | 11 | — | 0230-area.js |
| revFailed | 16625 | 6 | — | 0230-area.js |
| revLit | 16631 | 1 | — | 0230-area.js |
| revTo3d | 16632 | 25 | — | 0230-area.js |
| revHint | 16659 | 13 | — | 0230-area.js |
| revReady | 16674 | 7 | — | 0230-area.js |
| buildShapes | 16685 | 27 | — | 0230-area.js |
| buildShapes2d | 16712 | 1 | — | 0230-area.js |
| drawShape2d | 16715 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16727 | 23 | — | 0230-area.js |
| areaG | 16750 | 1 | — | 0230-area.js |
| areaTyped | 16754 | 1 | — | 0230-area.js |
| areaPairChanged | 16755 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16827 | 16 | — | 0230-area.js |
| findCrossings | 16847 | 44 | — | 0230-area.js |
| crossingsOver | 16894 | 12 | — | 0230-area.js |
| niceNumber | 16908 | 14 | — | 0230-area.js |
| short | 16922 | 1 | — | 0230-area.js |
| splitRoots | 16924 | 8 | — | 0230-area.js |
| computeArea | 16935 | 12 | — | 0230-area.js |
| areaNotDrawn | 16948 | 10 | — | 0230-area.js |
| areaKey | 16959 | 4 | — | 0230-area.js |
| showAreaMode | 16963 | 7 | — | 0230-area.js |
| setAreaMode | 16970 | 11 | — | 0230-area.js |
| revealArea | 16982 | 9 | — | 0230-area.js |
| computeAreaOnly | 16992 | 95 | — | 0230-area.js |
| seriesY | 17089 | 11 | — | 0230-area.js |
| drawArea | 17100 | 88 | — | 0230-area.js |
| fmtK | 17189 | 5 | — | 0230-area.js |
| revState | 17195 | 4 | — | 0230-area.js |
| revUndoable | 17199 | 12 | — | 0230-area.js |
| revRestore | 17211 | 7 | — | 0230-area.js |
| revOpen | 17219 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17238 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17239 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17241 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17246 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17258 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17261 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17274 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17289 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17338 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17345 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17352 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17363 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17386 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17407 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17421 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17431 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17435 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17490 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17492 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17638 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17665 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17756 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17902 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17934 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17947 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17963 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17964 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17966 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17978 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17991 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17998 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18002 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18013 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18219 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18236 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18402 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18420 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18423 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18447 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18467 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18474 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18499 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18512 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18578 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18691 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18726 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18739 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18769 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18791 | 1 | — | 0260-volume.js |
| shapeTo3d | 18793 | 7 | — | 0260-volume.js |
| buildVolume3d | 18800 | 146 | — | 0260-volume.js |
| volumeAuto | 18948 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18960 | 7 | — | 0260-volume.js |
| drawSphere | 18969 | 26 | — | 0260-volume.js |
| clearVolume | 18996 | 8 | — | 0260-volume.js |
| setVolumeShade | 19006 | 15 | — | 0260-volume.js |
| solidNow | 19029 | 7 | — | 0260-volume.js |
| showSolidValues | 19036 | 17 | — | 0260-volume.js |
| solidRefresh | 19054 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19059 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19066 | 30 | — | 0260-volume.js |
| volumeSetup | 19097 | 10 | — | 0260-volume.js |
| realRegion | 19117 | 10 | — | 0260-volume.js |
| findRealRegion | 19127 | 58 | — | 0260-volume.js |
| signChanges | 19186 | 9 | — | 0260-volume.js |
| polar | 19195 | 1 | — | 0260-volume.js |
| regionExpr | 19198 | 6 | — | 0260-volume.js |
| regionNumeric | 19206 | 10 | — | 0260-volume.js |
| regionDigits | 19217 | 1 | — | 0260-volume.js |
| regionExact | 19223 | 1 | — | 0260-volume.js |
| regionIntegral | 19226 | 8 | — | 0260-volume.js |
| aboutValue | 19235 | 1 | — | 0260-volume.js |
| computeVolume | 19238 | 32 | — | 0260-volume.js |
| encOffer | 19273 | 9 | — | 0260-volume.js |
| computeSurface | 19284 | 71 | — | 0260-volume.js |
| encD | 19378 | 1 | — | 0260-volume.js |
| encGrid | 19380 | 5 | — | 0260-volume.js |
| encParts | 19386 | 22 | — | 0260-volume.js |
| encEdge | 19410 | 14 | — | 0260-volume.js |
| nearSimples | 19425 | 12 | — | 0260-volume.js |
| nearSimple | 19437 | 1 | — | 0260-volume.js |
| shiftSq | 19439 | 1 | — | 0260-volume.js |
| encValues | 19441 | 1 | — | 0260-volume.js |
| encRound | 19443 | 39 | — | 0260-volume.js |
| encRect | 19484 | 33 | — | 0260-volume.js |
| encSum | 19519 | 28 | — | 0260-volume.js |
| encNumeric | 19549 | 6 | — | 0260-volume.js |
| encText | 19556 | 12 | — | 0260-volume.js |
| encExpr | 19570 | 13 | — | 0260-volume.js |
| encIntegral | 19585 | 20 | — | 0260-volume.js |
| encRegion | 19608 | 34 | — | 0260-volume.js |
| computeEnclosed | 19643 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19733 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19734 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19747 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19759 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19780 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19782 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19882 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19955 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19972 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19972 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19974 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19982 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19997 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20005 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20011 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20046 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20056 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20068 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20152 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20158 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20167 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20246 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20248 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20257 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20282 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20313 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20379 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20399 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20412 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20423 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20424 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20430 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20488 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20489 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20489 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20490 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20491 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20492 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20493 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20530 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20544 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20545 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20551 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20575 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20584 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20619 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20626 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20629 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20636 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20654 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20661 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20689 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20696 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20701 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20702 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20892 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20905 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20955 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20963 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20979 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21013 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21031 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21032 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21039 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21045 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21057 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21062 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21077 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21096 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21117 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21167 | 10 | — | 0290-3d-plot-1.js |
| labText | 21178 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21181 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21182 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21193 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21208 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21213 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21232 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21247 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21276 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21278 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21280 | 1 | — | 0290-3d-plot-1.js |
| digits | 21282 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21292 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21296 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21303 | 29 | — | 0290-3d-plot-1.js |
| digText | 21333 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21342 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21344 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21346 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21350 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21362 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21442 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21451 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21467 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21474 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21647 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21674 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21703 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21724 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21736 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21749 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21762 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21820 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21823 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21852 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21930 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21961 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22002 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22047 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22054 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22060 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22069 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22074 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22080 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22081 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22082 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22086 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22087 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22088 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22096 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22148 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22172 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22229 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22259 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22292 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22316 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22323 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22382 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22389 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22600 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22619 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22662 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22665 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22666 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22668 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22672 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22678 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22793 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22842 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22862 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22997 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23010 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23067 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23188 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23353 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23396 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23597 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23618 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23620 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23631 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23650 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23681 | 1 | — | 0310-3d-plot-3.js |
| pp | 23683 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23686 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23693 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23703 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23710 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23748 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23788 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23796 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23803 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23833 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23835 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23842 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23859 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23873 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23948 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24063 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24133 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24162 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24215 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24240 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24299 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24311 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24563 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24567 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25354 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25367 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25388 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25419 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25639 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25640 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25642 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25651 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25652 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25654 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25657 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25658 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25664 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25675 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25676 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25689 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25722 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25736 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25756 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25779 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25803 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25823 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25840 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25845 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25851 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25865 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25866 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25883 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25909 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25920 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25944 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25957 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25984 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26527 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26533 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26537 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26538 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26539 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26545 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26564 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26622 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26626 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26632 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26640 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26653 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26858 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26920 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26923 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26926 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26927 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26928 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26954 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26961 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26973 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26982 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27002 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27025 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27031 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27035 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27054 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27092 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27136 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27170 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27172 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27173 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27179 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27181 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27193 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27206 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27218 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27229 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27248 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27261 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27283 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27290 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27302 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27307 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27352 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27380 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27395 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27443 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27691 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27716 | 14 | — | 0380-user-definitions.js |
| noteNames | 27731 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27750 | 8 | — | 0380-user-definitions.js |
| noArgument | 27759 | 1 | — | 0380-user-definitions.js |
| savedForm | 27761 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27766 | 30 | — | 0380-user-definitions.js |
| renameDef | 27800 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27811 | 5 | — | 0380-user-definitions.js |
| defsNow | 27817 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27823 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27839 | 1 | — | 0380-user-definitions.js |
| openDefs | 27840 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27995 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28003 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28022 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28050 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28060 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28061 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28070 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28081 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28091 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28135 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28156 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28168 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28181 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28194 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28195 | 28 | — | 0400-history-search-selection.js |
| selKey | 28228 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28229 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28253 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28278 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28286 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28315 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28323 | 12 | — | 0400-history-search-selection.js |
| selMore | 28335 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28408 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28413 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28425 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28426 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28442 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28451 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28481 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28495 | 7 | — | 0410-memory-keys.js |
| showMemory | 28502 | 10 | — | 0410-memory-keys.js |
| memOp | 28518 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28537 | 1 | — | 0410-memory-keys.js |
| memRecall | 28546 | 3 | — | 0410-memory-keys.js |
| memAdd | 28551 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28621 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28635 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28652 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28657 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28674 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28684 | 5 | — | 0420-what-is-new.js |
| CARDS | 28691 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28699 | 5 | — | 0420-what-is-new.js |
| closeNews | 28706 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28707 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28751 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28774 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28775 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28778 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28789 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28791 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28820 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28830 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28835 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28844 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28894 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28896 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28912 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28922 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28932 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28940 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28942 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28963 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28985 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29003 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29012 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29029 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29032 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29038 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29047 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29057 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29068 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29093 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29097 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29104 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29125 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29126 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29140 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29146 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29152 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29167 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29271 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29278 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29306 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29312 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29321 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29328 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29335 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29337 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29343 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29348 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29353 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29354 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29355 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29364 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29369 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29380 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29387 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29411 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29414 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29431 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29462 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29469 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29472 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29475 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29479 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29490 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29509 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29731 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29749 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29751 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29759 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29763 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29770 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29779 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29786 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29793 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29821 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29822 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29826 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29838 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29852 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29914 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29947 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30034 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30047 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30084 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30086 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30088 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30091 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30098 | 1 | — | 0440-everyday-calculations.js |
| grown | 30101 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30103 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30182 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30184 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30223 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30230 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30232 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30233 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30235 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30235 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30237 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30239 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30242 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30246 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30246 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30248 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30249 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30250 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30252 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30254 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30267 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30271 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30272 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30276 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30335 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30345 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30355 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30453 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30527 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30576 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30653 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30697 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30707 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30767 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30774 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30776 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30796 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30797 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30798 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30800 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30803 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30804 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30850 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30865 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30869 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30875 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30881 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30928 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30944 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30946 | 5 | — | 0460-statistics-1.js |
| statNum | 30952 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30967 | 5 | — | 0460-statistics-1.js |
| statVal | 30976 | 4 | — | 0460-statistics-1.js |
| statPlain | 30988 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30999 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31011 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31023 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31036 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31043 | 4 | — | 0460-statistics-1.js |
| statMedian | 31053 | 1 | — | 0460-statistics-1.js |
| statSum | 31057 | 5 | — | 0460-statistics-1.js |
| statOne | 31063 | 17 | — | 0460-statistics-1.js |
| allSame | 31083 | 1 | — | 0460-statistics-1.js |
| statLine | 31086 | 17 | — | 0460-statistics-1.js |
| statR2 | 31105 | 10 | — | 0460-statistics-1.js |
| statModels | 31116 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31236 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31250 | 1 | — | 0460-statistics-1.js |
| notePut | 31251 | 1 | — | 0460-statistics-1.js |
| noteSum | 31252 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31253 | 21 | — | 0460-statistics-1.js |
| slipKey | 31302 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31304 | 155 | — | 0460-statistics-1.js |
| importDecode | 31474 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31492 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31513 | 7 | — | 0460-statistics-1.js |
| importParse | 31521 | 33 | — | 0460-statistics-1.js |
| importFailText | 31554 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31567 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31582 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31658 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31682 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31688 | 2 | — | 0460-statistics-1.js |
| noteWord | 31692 | 1 | — | 0460-statistics-1.js |
| noteUses | 31694 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31708 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32402 | 9 | — | 0470-statistics-2.js |
| DISTS | 32412 | 7 | — | 0470-statistics-2.js |
| distCheck | 32421 | 7 | — | 0470-statistics-2.js |
| distPdf | 32429 | 14 | — | 0470-statistics-2.js |
| distMoments | 32464 | 7 | — | 0470-statistics-2.js |
| distRange | 32471 | 8 | — | 0470-statistics-2.js |
| distExpr | 32485 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32502 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32545 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32573 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32589 | 8 | — | 0470-statistics-2.js |
| tickNum | 32597 | 1 | — | 0470-statistics-2.js |
| binStep | 32601 | 10 | — | 0470-statistics-2.js |
| statPoly | 32612 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32633 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32635 | 1 | — | 0470-statistics-2.js |
| statsNow | 32641 | 1 | — | 0470-statistics-2.js |
| statsWith | 32648 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32660 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32683 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32697 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33448 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33454 | 5 | — | 0470-statistics-2.js |
| unitKind | 33469 | 1 | — | 0470-statistics-2.js |
| convUnits | 33472 | 1 | — | 0470-statistics-2.js |
| unitShort | 33474 | 1 | — | 0470-statistics-2.js |
| unitName | 33476 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33478 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33479 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33481 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33483 | 4 | — | 0470-statistics-2.js |
| plainText | 33493 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33495 | 6 | — | 0470-statistics-2.js |
| currencySign | 33502 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33509 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33511 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33514 | 1 | — | 0470-statistics-2.js |
| unitParts | 33516 | 12 | — | 0470-statistics-2.js |
| unitWords | 33529 | 1 | — | 0470-statistics-2.js |
| unitFind | 33531 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33553 | 33 | — | 0470-statistics-2.js |
| openConverter | 33588 | 5 | — | 0470-statistics-2.js |
| convertPane | 33600 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33607 | 253 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34066 | 1 | — | 0480-tools-1.js |
| toolMatches | 34067 | 6 | — | 0480-tools-1.js |
| toolTexts | 34078 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34091 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34100 | 4 | — | 0480-tools-1.js |
| toolMoment | 34109 | 1 | — | 0480-tools-1.js |
| toolCopy | 34110 | 1 | — | 0480-tools-1.js |
| toolKeep | 34111 | 1 | — | 0480-tools-1.js |
| toolMemo | 34113 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34114 | 1 | — | 0480-tools-1.js |
| itApi | 34115 | 8 | — | 0480-tools-1.js |
| loadCAD | 34124 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34130 | 4 | — | 0480-tools-1.js |
| cadApi | 34134 | 12 | — | 0480-tools-1.js |
| openCAD | 34146 | 4 | — | 0480-tools-1.js |
| pickCad | 34152 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34177 | 8 | — | 0480-tools-1.js |
| cadArrived | 34185 | 26 | — | 0480-tools-1.js |
| loadAR | 34212 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34215 | 4 | — | 0480-tools-1.js |
| arApi | 34221 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34228 | 3 | — | 0480-tools-1.js |
| loadTech | 34234 | 4 | — | 0480-tools-1.js |
| jsonOf | 34238 | 1 | — | 0480-tools-1.js |
| techApi | 34239 | 23 | — | 0480-tools-1.js |
| openTech | 34262 | 3 | — | 0480-tools-1.js |
| openToolLine | 34266 | 1 | — | 0480-tools-1.js |
| itKindOf | 34271 | 17 | — | 0480-tools-1.js |
| itWork | 34288 | 4 | — | 0480-tools-1.js |
| itPreview | 34293 | 8 | — | 0480-tools-1.js |
| itCommit | 34302 | 13 | — | 0480-tools-1.js |
| updateItBand | 34318 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34334 | 3 | — | 0480-tools-1.js |
| useTool | 34337 | 11 | — | 0480-tools-1.js |
| toolRow | 34348 | 5 | — | 0480-tools-1.js |
| openTools | 34353 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34419 | 2 | — | 0480-tools-1.js |
| PV | 34422 | 23 | — | 0480-tools-1.js |
| PHYS | 34447 | 146 | — | 0480-tools-1.js |
| sigDigits | 34594 | 8 | — | 0480-tools-1.js |
| sigRound | 34606 | 16 | — | 0480-tools-1.js |
| unitShow | 34623 | 1 | — | 0480-tools-1.js |
| supNum | 34624 | 1 | — | 0480-tools-1.js |
| unitDim | 34627 | 8 | — | 0480-tools-1.js |
| closedExpr | 34638 | 1 | — | 0480-tools-1.js |
| physValue | 34639 | 16 | — | 0480-tools-1.js |
| physParse | 34656 | 6 | — | 0480-tools-1.js |
| physAsk | 34675 | 1 | — | 0480-tools-1.js |
| physGate | 34677 | 21 | — | 0480-tools-1.js |
| physSolve | 34698 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34750 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34947 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34948 | 1 | — | 0480-tools-1.js |
| prRng | 34951 | 5 | — | 0480-tools-1.js |
| prGcd | 34956 | 1 | — | 0480-tools-1.js |
| prQ | 34957 | 1 | — | 0480-tools-1.js |
| prQtext | 34958 | 1 | — | 0480-tools-1.js |
| prPoly | 34961 | 9 | — | 0480-tools-1.js |
| prMake | 34971 | 75 | — | 0480-tools-1.js |
| prSteps | 35047 | 1 | — | 0480-tools-1.js |
| prAsk | 35048 | 6 | — | 0480-tools-1.js |
| prAnswer | 35055 | 8 | — | 0480-tools-1.js |
| prParts | 35064 | 7 | — | 0480-tools-1.js |
| prJudge | 35072 | 23 | — | 0480-tools-1.js |
| prHint | 35096 | 11 | — | 0480-tools-1.js |
| prRedo | 35107 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35108 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35109 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35113 | 2 | — | 0480-tools-1.js |
| prIsIT | 35115 | 1 | — | 0480-tools-1.js |
| prSub | 35116 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35117 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35118 | 76 | — | 0480-tools-1.js |
| prAskIT | 35194 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35220 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35232 | 18 | — | 0480-tools-1.js |
| prHintIT | 35251 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35279 | 32 | — | 0480-tools-1.js |
| itGoName | 35427 | 6 | — | 0490-tools-2.js |
| itGo | 35433 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35438 | 23 | — | 0490-tools-2.js |
| openITIndex | 35461 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35475 | 13 | — | 0490-tools-2.js |
| prPrint | 35488 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35498 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35608 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35692 | 1 | — | 0490-tools-2.js |
| cardOf | 35701 | 1 | — | 0490-tools-2.js |
| levelName | 35702 | 1 | — | 0490-tools-2.js |
| openLearn | 35703 | 30 | — | 0490-tools-2.js |
| cardGraph | 35734 | 37 | — | 0490-tools-2.js |
| cardExample | 35775 | 18 | — | 0490-tools-2.js |
| cardSection | 35793 | 1 | — | 0490-tools-2.js |
| symLearned | 35810 | 1 | — | 0490-tools-2.js |
| symDictInto | 35811 | 25 | — | 0490-tools-2.js |
| symExample | 35840 | 7 | — | 0490-tools-2.js |
| symSlider | 35848 | 28 | — | 0490-tools-2.js |
| openSymCard | 35877 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35904 | 33 | — | 0490-tools-2.js |
| openCard | 35938 | 34 | — | 0490-tools-2.js |
| autoArgs | 35973 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35974 | 27 | — | 0490-tools-2.js |
| keyWhere | 36005 | 8 | — | 0490-tools-2.js |
| howShown | 36013 | 1 | — | 0490-tools-2.js |
| howGo | 36014 | 1 | — | 0490-tools-2.js |
| howRow | 36015 | 9 | — | 0490-tools-2.js |
| cardForLine | 36025 | 24 | — | 0490-tools-2.js |
| cardKeys | 36050 | 1 | — | 0490-tools-2.js |
| cardHow | 36055 | 7 | — | 0490-tools-2.js |
| lsE | 36063 | 1 | — | 0490-tools-2.js |
| lsS | 36064 | 1 | — | 0490-tools-2.js |
| ownText | 36066 | 1 | — | 0490-tools-2.js |
| lessonFill | 36077 | 10 | — | 0490-tools-2.js |
| prHow | 36089 | 1 | — | 0490-tools-2.js |
| unitSheet | 36092 | 10 | — | 0490-tools-2.js |
| newestLine | 36105 | 1 | — | 0490-tools-2.js |
| openToolId | 36106 | 1 | — | 0490-tools-2.js |
| open3dTry | 36107 | 7 | — | 0490-tools-2.js |
| needLine | 36114 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36115 | 36 | — | 0490-tools-2.js |
| openAppCard | 36151 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36170 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36175 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36183 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36195 | 8 | — | 0500-lists.js |
| openLists | 36203 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36227 | 2 | — | 0510-result-actions.js |
| copyActs | 36229 | 1 | — | 0510-result-actions.js |
| valueSheet | 36230 | 6 | — | 0510-result-actions.js |
| resultSheet | 36244 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36257 | 7 | — | 0510-result-actions.js |
| keepResult | 36272 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36282 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36458 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36666 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36708 | 1 | — | 0520-settings.js |
| updateChips | 36709 | 12 | — | 0520-settings.js |
| fitBar | 36729 | 6 | — | 0520-settings.js |
| fitEntry | 36754 | 27 | — | 0520-settings.js |
| fieldInSight | 36783 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36793 | 10 | — | 0520-settings.js |
| precisionOther | 36804 | 6 | — | 0520-settings.js |
| cycle | 36810 | 7 | — | 0520-settings.js |
| quickNow | 36821 | 1 | — | 0520-settings.js |
| quickSheet | 36822 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36844 | 6 | — | 0520-settings.js |
| saveSettings | 36855 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36873 | 5 | — | 0530-about.js |
| shareApp | 36879 | 6 | — | 0530-about.js |
| sendFeedback | 36887 | 9 | — | 0530-about.js |
| openAbout | 36896 | 51 | — | 0530-about.js |
| loadLicenses | 36948 | 10 | — | 0530-about.js |
| openLicenses | 36958 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36987 | 1 | — | 0540-pro.js |
| proPrompt | 36993 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37030 | 5 | — | 0540-pro.js |
| openTerms | 37038 | 1 | — | 0540-pro.js |
| cautionLine | 37044 | 4 | — | 0540-pro.js |
| joinSentences | 37049 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37054 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37066 | 1 | — | 0540-pro.js |
| PRO_LINE | 37068 | 24 | — | 0540-pro.js |
| PRO_INFO | 37093 | 32 | — | 0540-pro.js |
| proFeatures | 37129 | 7 | — | 0540-pro.js |
| proIco | 37159 | 6 | — | 0540-pro.js |
| freeFeatures | 37166 | 6 | — | 0540-pro.js |
| openPro | 37172 | 7 | — | 0540-pro.js |
| proStrip | 37183 | 18 | — | 0540-pro.js |
| fillPro | 37201 | 78 | — | 0540-pro.js |
| buyPro | 37279 | 4 | — | 0540-pro.js |
| restorePro | 37283 | 5 | — | 0540-pro.js |
| proChanged | 37289 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37305 | 30 | — | 0550-export.js |
| plainNumber | 37340 | 4 | — | 0550-export.js |
| clearHistImport | 37352 | 4 | histImport | 0550-export.js |
| importHistory | 37356 | 6 | histImport | 0550-export.js |
| csvContext | 37377 | 6 | — | 0550-export.js |
| readContext | 37383 | 13 | — | 0550-export.js |
| mapSnapshot | 37396 | 1 | — | 0550-export.js |
| fitFormOk | 37401 | 1 | — | 0550-export.js |
| histArith | 37402 | 1 | — | 0550-export.js |
| histValueOk | 37403 | 1 | — | 0550-export.js |
| saysExact | 37406 | 1 | — | 0550-export.js |
| keptValueOk | 37407 | 1 | — | 0550-export.js |
| histDec | 37415 | 1 | — | 0550-export.js |
| histKindCell | 37423 | 1 | — | 0550-export.js |
| histValueCell | 37431 | 1 | — | 0550-export.js |
| histSolFits | 37434 | 9 | — | 0550-export.js |
| histValueFits | 37446 | 21 | — | 0550-export.js |
| histToolFromFile | 37471 | 15 | — | 0550-export.js |
| exprForm | 37490 | 1 | — | 0550-export.js |
| histKeyExpr | 37491 | 1 | — | 0550-export.js |
| histFromComma | 37493 | 7 | — | 0550-export.js |
| histFromFile | 37504 | 6 | — | 0550-export.js |
| histExprFromFile | 37513 | 4 | — | 0550-export.js |
| histMinute | 37519 | 1 | — | 0550-export.js |
| histFileSame | 37532 | 23 | — | 0550-export.js |
| histAnswerKey | 37558 | 6 | — | 0550-export.js |
| histSameLine | 37567 | 2 | — | 0550-export.js |
| renumberRead | 37573 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37588 | 6 | — | 0550-export.js |
| parseHistoryFile | 37595 | 94 | — | 0550-export.js |
| histCsvKey | 37714 | 1 | — | 0550-export.js |
| readHistoryFile | 37723 | 85 | histPinned | 0550-export.js |
| historyFileText | 37812 | 1 | — | 0550-export.js |
| exportHistory | 37815 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37846 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37851 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37859 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37869 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37875 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37884 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37902 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37932 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37955 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37962 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37999 | 7 | — | 0570-back-pause.js |
| resetKeys | 38010 | 5 | — | 0570-back-pause.js |
| resetSheet | 38015 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38040 | 12 | — | 0570-back-pause.js |
| undoReady | 38054 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38058 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38060 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38063 | 7 | — | 0570-back-pause.js |
| resetAll | 38070 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38100 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38109 | 23 | — | 0570-back-pause.js |
| defsOf | 38132 | 1 | — | 0570-back-pause.js |
| namesGone | 38134 | 10 | — | 0570-back-pause.js |
| putBackLater | 38147 | 7 | — | 0570-back-pause.js |
| lostSheet | 38156 | 10 | — | 0570-back-pause.js |
| resetUndo | 38166 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38227 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38236 | 4 | — | 0570-back-pause.js |
| plainObj | 38240 | 1 | — | 0570-back-pause.js |
| keptInner | 38242 | 1 | — | 0570-back-pause.js |
| nameOk | 38244 | 1 | — | 0570-back-pause.js |
| textOk | 38245 | 1 | — | 0570-back-pause.js |
| defVarOk | 38246 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38247 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38250 | 2 | — | 0570-back-pause.js |
| backupValue | 38253 | 57 | — | 0570-back-pause.js |
| backupCheck | 38313 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38362 | 4 | — | 0570-back-pause.js |
| utf8Size | 38387 | 10 | — | 0570-back-pause.js |
| megabytes | 38397 | 1 | — | 0570-back-pause.js |
| groupedInt | 38398 | 1 | — | 0570-back-pause.js |
| backupOver | 38400 | 35 | — | 0570-back-pause.js |
| backupData | 38436 | 24 | — | 0570-back-pause.js |
| backupExport | 38460 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38497 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38511 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38529 | 13 | — | 0570-back-pause.js |
| backupArrived | 38543 | 7 | — | 0570-back-pause.js |
| backupSheet | 38551 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38581 | 1 | — | 0570-back-pause.js |
| defineEach | 38583 | 13 | — | 0570-back-pause.js |
| backupApply | 38596 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38647 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38648 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38681 | 3 | — | 0580-boot.js |
| activeSkin | 38684 | 1 | — | 0580-boot.js |
| skinFace | 38686 | 6 | — | 0580-boot.js |
| openSettingAt | 38693 | 8 | — | 0580-boot.js |
| openThemes | 38702 | 5 | — | 0580-boot.js |
| closeSkinTip | 38712 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38713 | 21 | skinTip | 0580-boot.js |
| tellBars | 38737 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38747 | 7 | — | 0580-boot.js |
| addKeyHint | 38755 | 4 | — | 0580-boot.js |
| syncKeyHints | 38759 | 6 | — | 0580-boot.js |
| fitKeyHints | 38767 | 13 | — | 0580-boot.js |
| applyTheme | 38781 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38812 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38837 | 19 | — | 0580-boot.js |
| chooseLanguage | 38859 | 5 | — | 0580-boot.js |
| langAutoLabel | 38865 | 5 | — | 0580-boot.js |
| langAutoNote | 38870 | 1 | — | 0580-boot.js |
| setLanguage | 38871 | 25 | — | 0580-boot.js |
| boot | 38920 | 29 | — | 0580-boot.js |
| startupMark | 38954 | 8 | — | 0580-boot.js |
| startEngine | 38962 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
