# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,970、ページの関数の一番上の関数 1,781、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24558 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32653 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31664 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25975 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5703 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24302 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33557 | 248 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27424 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29465 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14641 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36403 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18004 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26634 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23387 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9649 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20693 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34695 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22380 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21465 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18227 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23179 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12082 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31260 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27796 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18791 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34392 | 146 | tools | 0480-tools-1.js |
| revShells | 17483 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17747 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5016 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15345 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12251 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1862 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2857 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29702 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1684 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11391 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1869 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2362 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27977 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8765 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2824 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28090 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31536 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1866 | 57 | 2 | keepLine, releaseKept |
| histSel | 1844 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1871 | 8 | 2 | liveCell, liveCellOff |
| page | 2153 | 8 | 2 | setPage, settingsChanged |
| sugData | 13393 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1846 | 5 | 2 | memAdd, memOp |
| backupTip | 38591 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1844 | 4 | 2 | closeNews, showNews |
| fromBand | 1872 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5632 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5632 | 3 | 2 | commit, commitWork |
| skinTip | 38656 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1844 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1871 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1942 | 2 | 2 | autoFold, foldKeys |
| refitT | 849 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 933 | 1 | 2 | openSettings, saveSettings |
| livePending | 1870 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5632 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12740 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13393 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37294 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28887 | 4 | 1 | digitsMark |
| histReveal | 1875 | 3 | 1 | revealHistLine |
| pinch | 2002 | 3 | 1 | bindPinch |
| engineName | 36808 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1870 | 2 | 1 | showPreview |
| progEl | 2534 | 2 | 1 | progBand |
| rpnEl | 2734 | 2 | 1 | rpnPaint |
| previewTimer | 3577 | 2 | 1 | exprChanged |
| busyTimer | 5632 | 2 | 1 | commitWork |
| flashTimer | 5997 | 2 | 1 | flashRecorded |
| iRad | 15751 | 2 | 1 | computeCurveSolid |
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
| pasteValue | 7392 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7400 | 10 | — | 0110-giac-2.js |
| pastedValues | 7411 | 7 | — | 0110-giac-2.js |
| pastedCells | 7419 | 8 | — | 0110-giac-2.js |
| pasteText | 7429 | 6 | — | 0110-giac-2.js |
| clipApi | 7438 | 1 | — | 0110-giac-2.js |
| clipShow | 7441 | 4 | — | 0110-giac-2.js |
| clipLook | 7445 | 8 | — | 0110-giac-2.js |
| clipPaste | 7453 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7466 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7535 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7544 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7573 | 27 | — | 0110-giac-2.js |
| parseBlock | 7601 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7615 | 21 | — | 0110-giac-2.js |
| formPaste | 7636 | 28 | — | 0110-giac-2.js |
| splitTop | 7666 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7677 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7720 | 9 | — | 0110-giac-2.js |
| hasX | 7735 | 1 | — | 0110-giac-2.js |
| r6 | 7736 | 1 | — | 0110-giac-2.js |
| eqVars | 7737 | 4 | — | 0110-giac-2.js |
| formGraphable | 7741 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7761 | 12 | — | 0110-giac-2.js |
| around | 7773 | 1 | — | 0110-giac-2.js |
| pairText | 7774 | 1 | — | 0110-giac-2.js |
| formGraph | 7775 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7859 | 11 | — | 0120-giac-3.js |
| plotSystem | 7871 | 15 | — | 0120-giac-3.js |
| matrixRows | 7897 | 15 | — | 0120-giac-3.js |
| graphRoute | 7912 | 39 | — | 0120-giac-3.js |
| graphOf | 7951 | 23 | — | 0120-giac-3.js |
| graphLabel | 7975 | 2 | — | 0120-giac-3.js |
| plottable | 7982 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7991 | 1 | — | 0120-giac-3.js |
| beforeClose | 7993 | 4 | — | 0120-giac-3.js |
| selectBox | 7999 | 17 | — | 0120-giac-3.js |
| firstPart | 8018 | 1 | — | 0120-giac-3.js |
| referenceParts | 8032 | 1 | — | 0120-giac-3.js |
| referenceText | 8033 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8034 | 1 | — | 0120-giac-3.js |
| lineRefs | 8036 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8037 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8064 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8086 | 1 | — | 0120-giac-3.js |
| asValue | 8089 | 1 | — | 0120-giac-3.js |
| refsPut | 8091 | 23 | — | 0120-giac-3.js |
| putAns | 8120 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8131 | 1 | — | 0120-giac-3.js |
| isOwnName | 8142 | 1 | — | 0120-giac-3.js |
| ansApart | 8143 | 1 | — | 0120-giac-3.js |
| ansFixed | 8144 | 12 | — | 0120-giac-3.js |
| ansNot | 8156 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8170 | 1 | — | 0120-giac-3.js |
| hasConstant | 8203 | 4 | — | 0120-giac-3.js |
| rowValue | 8208 | 9 | — | 0120-giac-3.js |
| insertText | 8221 | 1 | — | 0120-giac-3.js |
| wrapValue | 8222 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8225 | 7 | — | 0120-giac-3.js |
| roundHowText | 8233 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8239 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8245 | 1 | — | 0120-giac-3.js |
| sureZeros | 8250 | 5 | — | 0120-giac-3.js |
| farFrom | 8256 | 8 | — | 0120-giac-3.js |
| halfUlp | 8265 | 1 | — | 0120-giac-3.js |
| keptValue | 8273 | 10 | — | 0120-giac-3.js |
| applyUnc | 8285 | 1 | — | 0120-giac-3.js |
| settlePM | 8290 | 1 | — | 0120-giac-3.js |
| settleUnc | 8295 | 23 | — | 0120-giac-3.js |
| pmRight | 8335 | 1 | — | 0120-giac-3.js |
| lossKind | 8336 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8351 | 1 | — | 0120-giac-3.js |
| lossFound | 8355 | 18 | — | 0120-giac-3.js |
| settleLoss | 8375 | 35 | — | 0120-giac-3.js |
| lossPreview | 8412 | 6 | — | 0120-giac-3.js |
| decParts | 8420 | 1 | — | 0120-giac-3.js |
| sigDigits | 8422 | 1 | — | 0120-giac-3.js |
| roundSig | 8424 | 1 | — | 0120-giac-3.js |
| decAgree | 8426 | 1 | — | 0120-giac-3.js |
| curPrecision | 8428 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8432 | 1 | — | 0120-giac-3.js |
| ansBack | 8448 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8466 | 1 | — | 0120-giac-3.js |
| bigGet | 8472 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8475 | 1 | — | 0120-giac-3.js |
| bigTried | 8476 | 1 | — | 0120-giac-3.js |
| hpGet | 8477 | 1 | — | 0120-giac-3.js |
| selUnc | 8481 | 5 | — | 0120-giac-3.js |
| lineUsable | 8487 | 1 | — | 0120-giac-3.js |
| refApprox | 8489 | 7 | — | 0120-giac-3.js |
| refineRefs | 8500 | 36 | — | 0120-giac-3.js |
| askExact | 8546 | 8 | — | 0120-giac-3.js |
| askValue | 8554 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8564 | 23 | — | 0120-giac-3.js |
| knowSure | 8589 | 26 | — | 0120-giac-3.js |
| sureRefs | 8616 | 6 | — | 0120-giac-3.js |
| lineAgain | 8627 | 1 | — | 0120-giac-3.js |
| ungrouped | 8628 | 1 | — | 0120-giac-3.js |
| bigExact | 8629 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8670 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8682 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8688 | 4 | — | 0120-giac-3.js |
| insertResult | 8693 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8732 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8741 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8743 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8749 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8750 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8758 | 1 | — | 0120-giac-3.js |
| renderHistory | 8766 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8805 | 4 | — | 0120-giac-3.js |
| drawOlder | 8809 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8824 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8828 | 12 | — | 0120-giac-3.js |
| historyItem | 8841 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8904 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8930 | 16 | — | 0120-giac-3.js |
| oneItems | 8953 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8954 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8955 | 11 | — | 0120-giac-3.js |
| oneLines | 8966 | 14 | — | 0120-giac-3.js |
| edgeFade | 8982 | 6 | — | 0120-giac-3.js |
| fadeSel | 8992 | 1 | — | 0120-giac-3.js |
| fadesIn | 8993 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9006 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9018 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9049 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9101 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9102 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9110 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9145 | 1 | — | 0120-giac-3.js |
| historyMenu | 9146 | 93 | — | 0120-giac-3.js |
| functionOfX | 9242 | 8 | — | 0120-giac-3.js |
| outerParens | 9251 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9270 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9329 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9339 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9349 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9362 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9367 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9379 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9381 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9394 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9397 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9417 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9423 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9424 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9431 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9461 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9462 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9466 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9484 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9602 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9649 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9840 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9902 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9937 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9958 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11072 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11086 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11089 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11095 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11096 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11113 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11117 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11118 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11130 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11140 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11202 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11242 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11375 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11417 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11424 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11425 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11437 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11438 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11439 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11440 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11446 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11472 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11486 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11493 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11509 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11577 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11619 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11628 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11637 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11646 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11656 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11672 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11680 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11686 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11702 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11707 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11719 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11720 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11722 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11725 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11731 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11744 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11745 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11747 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11754 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11772 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11783 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11788 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11802 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11818 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11825 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11833 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11834 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11883 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11885 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11932 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11950 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11958 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11979 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11980 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11993 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12009 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12043 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12057 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12064 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12065 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12077 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12082 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12243 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12253 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12271 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12280 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12301 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12307 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12328 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12334 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12344 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12359 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12391 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12396 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12435 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12465 | 4 | — | 0150-a-line-of-the.js |
| layers | 12469 | 17 | — | 0150-a-line-of-the.js |
| panel | 12488 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12533 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12608 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12616 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12633 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12684 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12714 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12741 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12746 | 14 | — | 0160-examples.js |
| runStarter | 12760 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12770 | 1 | — | 0160-examples.js |
| useExample | 12912 | 4 | — | 0160-examples.js |
| openExamples | 12916 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12952 | 8 | — | 0170-catalogs.js |
| readCatalog | 12960 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13014 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13022 | 7 | — | 0170-catalogs.js |
| catName | 13070 | 1 | — | 0170-catalogs.js |
| openCatalog | 13232 | 68 | — | 0170-catalogs.js |
| localName | 13305 | 8 | — | 0170-catalogs.js |
| catalogRow | 13313 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13353 | 6 | — | 0170-catalogs.js |
| argSep | 13361 | 1 | — | 0170-catalogs.js |
| syntaxText | 13362 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13373 | 4 | — | 0170-catalogs.js |
| useItem | 13377 | 5 | — | 0170-catalogs.js |
| unitText | 13420 | 5 | — | 0170-catalogs.js |
| loadSugData | 13425 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13432 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13460 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13476 | 15 | — | 0170-catalogs.js |
| unitsIn | 13493 | 14 | — | 0170-catalogs.js |
| unitNote | 13507 | 1 | — | 0170-catalogs.js |
| conversionChips | 13535 | 13 | — | 0170-catalogs.js |
| nameChips | 13550 | 40 | — | 0170-catalogs.js |
| unitCategory | 13591 | 4 | — | 0170-catalogs.js |
| showSuggest | 13595 | 11 | — | 0170-catalogs.js |
| applySuggest | 13607 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13634 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13676 | 62 | — | 0170-catalogs.js |
| argContext | 13744 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13762 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13799 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13831 | 1 | — | 0180-plot.js |
| topParts | 13833 | 12 | — | 0180-plot.js |
| topEquals | 13846 | 9 | — | 0180-plot.js |
| polarText | 13856 | 1 | — | 0180-plot.js |
| lineItems | 13858 | 28 | — | 0180-plot.js |
| equal2dKey | 13890 | 1 | — | 0180-plot.js |
| equal2dFor | 13891 | 9 | — | 0180-plot.js |
| plotItems | 13900 | 7 | — | 0180-plot.js |
| itemDefines | 13910 | 1 | — | 0180-plot.js |
| boxKind | 13925 | 1 | — | 0180-plot.js |
| tRange | 13927 | 1 | — | 0180-plot.js |
| sampleCurve | 13929 | 28 | — | 0180-plot.js |
| marchCells | 13959 | 48 | — | 0180-plot.js |
| gridAxis | 14007 | 1 | — | 0180-plot.js |
| computeImplicit | 14009 | 50 | — | 0180-plot.js |
| implicitWindow | 14060 | 8 | — | 0180-plot.js |
| shownExpr | 14071 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14083 | 1 | — | 0190-sliders.js |
| fkLetters | 14086 | 4 | — | 0190-sliders.js |
| sliderLetters | 14090 | 10 | — | 0190-sliders.js |
| withSliders | 14101 | 4 | — | 0190-sliders.js |
| sliderOf | 14108 | 9 | — | 0190-sliders.js |
| sliderSet | 14117 | 5 | — | 0190-sliders.js |
| sliderValues | 14122 | 5 | — | 0190-sliders.js |
| sliderShown | 14127 | 1 | — | 0190-sliders.js |
| sliderBox | 14130 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14258 | 22 | — | 0190-sliders.js |
| sliderGif | 14282 | 39 | — | 0190-sliders.js |
| frameWithBand | 14322 | 12 | — | 0190-sliders.js |
| closedCurve | 14336 | 6 | — | 0190-sliders.js |
| selfCrossings | 14348 | 35 | — | 0190-sliders.js |
| crossesItself | 14383 | 40 | — | 0190-sliders.js |
| polarCover | 14432 | 42 | — | 0190-sliders.js |
| overlapShare | 14474 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14514 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14545 | 1 | — | 0190-sliders.js |
| curveValue | 14546 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14567 | 23 | — | 0190-sliders.js |
| computeCurves | 14590 | 12 | — | 0190-sliders.js |
| curvesBox | 14603 | 8 | — | 0190-sliders.js |
| drawCurves | 14611 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14631 | 10 | — | 0190-sliders.js |
| openPlot | 14641 | 213 | — | 0190-sliders.js |
| openPlotWith | 14862 | 30 | — | 0190-sliders.js |
| askEngine | 14897 | 4 | — | 0190-sliders.js |
| askNumber | 14906 | 4 | — | 0190-sliders.js |
| askText | 14912 | 1 | — | 0190-sliders.js |
| withoutC | 14916 | 8 | — | 0190-sliders.js |
| applyPending | 14925 | 45 | — | 0190-sliders.js |
| compute | 14970 | 98 | — | 0190-sliders.js |
| autoView | 15068 | 50 | — | 0190-sliders.js |
| ctlRoom | 15119 | 4 | — | 0190-sliders.js |
| withoutRoom | 15124 | 5 | — | 0190-sliders.js |
| gifRoom | 15130 | 5 | — | 0190-sliders.js |
| niceStep | 15135 | 6 | — | 0190-sliders.js |
| fmt | 15142 | 7 | — | 0190-sliders.js |
| gridValues | 15151 | 8 | — | 0190-sliders.js |
| viewOk | 15160 | 4 | — | 0190-sliders.js |
| draw | 15164 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15275 | 27 | — | 0190-sliders.js |
| shortValue | 15304 | 10 | — | 0190-sliders.js |
| zoom | 15314 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15345 | 134 | — | 0190-sliders.js |
| showPoint | 15479 | 22 | — | 0190-sliders.js |
| setItems | 15502 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15534 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15582 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15583 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15588 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15604 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15608 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15609 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15624 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15653 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15663 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15688 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15749 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15754 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15755 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15757 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15761 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15772 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15783 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15793 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15819 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15837 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15861 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15873 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15882 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15885 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15887 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15895 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15915 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15938 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15946 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15948 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15962 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15988 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15990 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15996 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16011 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16019 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16021 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16041 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16064 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16070 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16077 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16099 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16130 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16136 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16146 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16178 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16198 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16200 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16210 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16228 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16236 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16243 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16260 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16272 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16285 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16287 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16292 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16298 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16299 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16301 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16302 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16309 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16319 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16327 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16379 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16384 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16392 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16407 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16439 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16508 | 65 | — | 0230-area.js |
| syncAreaBox | 16574 | 8 | — | 0230-area.js |
| setAreaOpen | 16584 | 11 | — | 0230-area.js |
| revToggled | 16597 | 11 | — | 0230-area.js |
| revFailed | 16616 | 6 | — | 0230-area.js |
| revLit | 16622 | 1 | — | 0230-area.js |
| revTo3d | 16623 | 25 | — | 0230-area.js |
| revHint | 16650 | 13 | — | 0230-area.js |
| revReady | 16665 | 7 | — | 0230-area.js |
| buildShapes | 16676 | 27 | — | 0230-area.js |
| buildShapes2d | 16703 | 1 | — | 0230-area.js |
| drawShape2d | 16706 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16718 | 23 | — | 0230-area.js |
| areaG | 16741 | 1 | — | 0230-area.js |
| areaTyped | 16745 | 1 | — | 0230-area.js |
| areaPairChanged | 16746 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16818 | 16 | — | 0230-area.js |
| findCrossings | 16838 | 44 | — | 0230-area.js |
| crossingsOver | 16885 | 12 | — | 0230-area.js |
| niceNumber | 16899 | 14 | — | 0230-area.js |
| short | 16913 | 1 | — | 0230-area.js |
| splitRoots | 16915 | 8 | — | 0230-area.js |
| computeArea | 16926 | 12 | — | 0230-area.js |
| areaNotDrawn | 16939 | 10 | — | 0230-area.js |
| areaKey | 16950 | 4 | — | 0230-area.js |
| showAreaMode | 16954 | 7 | — | 0230-area.js |
| setAreaMode | 16961 | 11 | — | 0230-area.js |
| revealArea | 16973 | 9 | — | 0230-area.js |
| computeAreaOnly | 16983 | 95 | — | 0230-area.js |
| seriesY | 17080 | 11 | — | 0230-area.js |
| drawArea | 17091 | 88 | — | 0230-area.js |
| fmtK | 17180 | 5 | — | 0230-area.js |
| revState | 17186 | 4 | — | 0230-area.js |
| revUndoable | 17190 | 12 | — | 0230-area.js |
| revRestore | 17202 | 7 | — | 0230-area.js |
| revOpen | 17210 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17229 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17230 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17232 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17237 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17249 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17252 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17265 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17280 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17329 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17336 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17343 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17354 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17377 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17398 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17412 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17422 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17426 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17481 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17483 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17629 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17656 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17747 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17893 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17925 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17938 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17954 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17955 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17957 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17969 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17982 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17989 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17993 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18004 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18210 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18227 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18393 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18411 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18414 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18438 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18458 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18465 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18490 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18503 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18569 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18682 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18717 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18730 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18760 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18782 | 1 | — | 0260-volume.js |
| shapeTo3d | 18784 | 7 | — | 0260-volume.js |
| buildVolume3d | 18791 | 146 | — | 0260-volume.js |
| volumeAuto | 18939 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18951 | 7 | — | 0260-volume.js |
| drawSphere | 18960 | 26 | — | 0260-volume.js |
| clearVolume | 18987 | 8 | — | 0260-volume.js |
| setVolumeShade | 18997 | 15 | — | 0260-volume.js |
| solidNow | 19020 | 7 | — | 0260-volume.js |
| showSolidValues | 19027 | 17 | — | 0260-volume.js |
| solidRefresh | 19045 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19050 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19057 | 30 | — | 0260-volume.js |
| volumeSetup | 19088 | 10 | — | 0260-volume.js |
| realRegion | 19108 | 10 | — | 0260-volume.js |
| findRealRegion | 19118 | 58 | — | 0260-volume.js |
| signChanges | 19177 | 9 | — | 0260-volume.js |
| polar | 19186 | 1 | — | 0260-volume.js |
| regionExpr | 19189 | 6 | — | 0260-volume.js |
| regionNumeric | 19197 | 10 | — | 0260-volume.js |
| regionDigits | 19208 | 1 | — | 0260-volume.js |
| regionExact | 19214 | 1 | — | 0260-volume.js |
| regionIntegral | 19217 | 8 | — | 0260-volume.js |
| aboutValue | 19226 | 1 | — | 0260-volume.js |
| computeVolume | 19229 | 32 | — | 0260-volume.js |
| encOffer | 19264 | 9 | — | 0260-volume.js |
| computeSurface | 19275 | 71 | — | 0260-volume.js |
| encD | 19369 | 1 | — | 0260-volume.js |
| encGrid | 19371 | 5 | — | 0260-volume.js |
| encParts | 19377 | 22 | — | 0260-volume.js |
| encEdge | 19401 | 14 | — | 0260-volume.js |
| nearSimples | 19416 | 12 | — | 0260-volume.js |
| nearSimple | 19428 | 1 | — | 0260-volume.js |
| shiftSq | 19430 | 1 | — | 0260-volume.js |
| encValues | 19432 | 1 | — | 0260-volume.js |
| encRound | 19434 | 39 | — | 0260-volume.js |
| encRect | 19475 | 33 | — | 0260-volume.js |
| encSum | 19510 | 28 | — | 0260-volume.js |
| encNumeric | 19540 | 6 | — | 0260-volume.js |
| encText | 19547 | 12 | — | 0260-volume.js |
| encExpr | 19561 | 13 | — | 0260-volume.js |
| encIntegral | 19576 | 20 | — | 0260-volume.js |
| encRegion | 19599 | 34 | — | 0260-volume.js |
| computeEnclosed | 19634 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19724 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19725 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19738 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19750 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19771 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19773 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19873 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19946 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19963 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19963 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19965 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19973 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19988 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19996 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20002 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20037 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20047 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20059 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20143 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20149 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20158 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20237 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20239 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20248 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20273 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20304 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20370 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20390 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20403 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20414 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20415 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20421 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20479 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20480 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20480 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20481 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20482 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20483 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20484 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20521 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20535 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20536 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20542 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20566 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20575 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20610 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20617 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20620 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20627 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20645 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20652 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20680 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20687 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20692 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20693 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20883 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20896 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20946 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20954 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20970 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21004 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21022 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21023 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21030 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21036 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21048 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21053 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21068 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21087 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21108 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21158 | 10 | — | 0290-3d-plot-1.js |
| labText | 21169 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21172 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21173 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21184 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21199 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21204 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21223 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21238 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21267 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21269 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21271 | 1 | — | 0290-3d-plot-1.js |
| digits | 21273 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21283 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21287 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21294 | 29 | — | 0290-3d-plot-1.js |
| digText | 21324 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21333 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21335 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21337 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21341 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21353 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21433 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21442 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21458 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21465 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21638 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21665 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21694 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21715 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21727 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21740 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21753 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21811 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21814 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21843 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21921 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21952 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21993 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22038 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22045 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22051 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22060 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22065 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22071 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22072 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22073 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22077 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22078 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22079 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22087 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22139 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22163 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22220 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22250 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22283 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22307 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22314 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22373 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22380 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22591 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22610 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22653 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22656 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22657 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22659 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22663 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22669 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22784 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22833 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22853 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22988 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23001 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23058 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23179 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23344 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23387 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23588 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23609 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23611 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23622 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23641 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23672 | 1 | — | 0310-3d-plot-3.js |
| pp | 23674 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23677 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23684 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23694 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23701 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23739 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23779 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23787 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23794 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23824 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23826 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23833 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23850 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23864 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23939 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24054 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24124 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24153 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24206 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24231 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24290 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24302 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24554 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24558 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25345 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25358 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25379 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25410 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25630 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25631 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25633 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25642 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25643 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25645 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25648 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25649 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25655 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25666 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25667 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25680 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25713 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25727 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25747 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25770 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25794 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25814 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25831 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25836 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25842 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25856 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25857 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25874 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25900 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25911 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25935 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25948 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25975 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26518 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26524 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26526 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26545 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26603 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26607 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26613 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26621 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26634 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26839 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26901 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26904 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26907 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26908 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26909 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26935 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26942 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26954 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26963 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26983 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27006 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27012 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27016 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27035 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27073 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27117 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27151 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27153 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27154 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27160 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27162 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27174 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27187 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27199 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27210 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27229 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27242 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27264 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27271 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27283 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27288 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27333 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27361 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27376 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27424 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27647 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27672 | 14 | — | 0380-user-definitions.js |
| noteNames | 27687 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27706 | 8 | — | 0380-user-definitions.js |
| noArgument | 27715 | 1 | — | 0380-user-definitions.js |
| savedForm | 27717 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27722 | 30 | — | 0380-user-definitions.js |
| renameDef | 27756 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27767 | 5 | — | 0380-user-definitions.js |
| defsNow | 27773 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27779 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27795 | 1 | — | 0380-user-definitions.js |
| openDefs | 27796 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27951 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27959 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27978 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28006 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28016 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28017 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28026 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28037 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28047 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28091 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28112 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28124 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28137 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28150 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28151 | 28 | — | 0400-history-search-selection.js |
| selKey | 28184 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28185 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28209 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28234 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28242 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28271 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28279 | 12 | — | 0400-history-search-selection.js |
| selMore | 28291 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28364 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28369 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28381 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28382 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28398 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28407 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28437 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28451 | 7 | — | 0410-memory-keys.js |
| showMemory | 28458 | 10 | — | 0410-memory-keys.js |
| memOp | 28474 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28493 | 1 | — | 0410-memory-keys.js |
| memRecall | 28502 | 3 | — | 0410-memory-keys.js |
| memAdd | 28507 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28577 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28591 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28608 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28613 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28630 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28640 | 5 | — | 0420-what-is-new.js |
| CARDS | 28647 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28655 | 5 | — | 0420-what-is-new.js |
| closeNews | 28662 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28663 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28707 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28730 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28731 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28734 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28745 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28747 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28776 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28786 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28791 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28800 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28850 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28852 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28868 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28878 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28888 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28896 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28898 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28919 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28941 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28959 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28968 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28985 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28988 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28994 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29003 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29013 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29024 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29049 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29053 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29060 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29081 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29082 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29096 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29102 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29108 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29123 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29227 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29234 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29262 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29268 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29277 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29284 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29291 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29293 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29299 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29304 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29309 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29310 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29311 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29320 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29325 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29336 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29343 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29367 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29370 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29387 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29418 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29425 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29428 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29431 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29435 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29446 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29465 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29687 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29705 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29707 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29715 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29719 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29726 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29735 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29742 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29749 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29777 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29778 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29782 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29794 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29808 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29870 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29903 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29990 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30003 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30040 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30042 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30044 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30047 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30054 | 1 | — | 0440-everyday-calculations.js |
| grown | 30057 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30059 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30138 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30140 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30179 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30186 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30188 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30189 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30191 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30191 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30193 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30195 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30198 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30202 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30202 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30204 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30205 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30206 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30208 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30210 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30223 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30227 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30228 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30232 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30291 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30301 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30311 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30409 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30483 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30532 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30609 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30653 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30663 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30723 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30730 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30732 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30752 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30753 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30754 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30756 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30759 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30760 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30806 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30821 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30825 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30831 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30837 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30884 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30900 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30902 | 5 | — | 0460-statistics-1.js |
| statNum | 30908 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30923 | 5 | — | 0460-statistics-1.js |
| statVal | 30932 | 4 | — | 0460-statistics-1.js |
| statPlain | 30944 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30955 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30967 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30979 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30992 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30999 | 4 | — | 0460-statistics-1.js |
| statMedian | 31009 | 1 | — | 0460-statistics-1.js |
| statSum | 31013 | 5 | — | 0460-statistics-1.js |
| statOne | 31019 | 17 | — | 0460-statistics-1.js |
| allSame | 31039 | 1 | — | 0460-statistics-1.js |
| statLine | 31042 | 17 | — | 0460-statistics-1.js |
| statR2 | 31061 | 10 | — | 0460-statistics-1.js |
| statModels | 31072 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31192 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31206 | 1 | — | 0460-statistics-1.js |
| notePut | 31207 | 1 | — | 0460-statistics-1.js |
| noteSum | 31208 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31209 | 21 | — | 0460-statistics-1.js |
| slipKey | 31258 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31260 | 155 | — | 0460-statistics-1.js |
| importDecode | 31430 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31448 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31469 | 7 | — | 0460-statistics-1.js |
| importParse | 31477 | 33 | — | 0460-statistics-1.js |
| importFailText | 31510 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31523 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31538 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31614 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31638 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31644 | 2 | — | 0460-statistics-1.js |
| noteWord | 31648 | 1 | — | 0460-statistics-1.js |
| noteUses | 31650 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31664 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32358 | 9 | — | 0470-statistics-2.js |
| DISTS | 32368 | 7 | — | 0470-statistics-2.js |
| distCheck | 32377 | 7 | — | 0470-statistics-2.js |
| distPdf | 32385 | 14 | — | 0470-statistics-2.js |
| distMoments | 32420 | 7 | — | 0470-statistics-2.js |
| distRange | 32427 | 8 | — | 0470-statistics-2.js |
| distExpr | 32441 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32458 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32501 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32529 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32545 | 8 | — | 0470-statistics-2.js |
| tickNum | 32553 | 1 | — | 0470-statistics-2.js |
| binStep | 32557 | 10 | — | 0470-statistics-2.js |
| statPoly | 32568 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32589 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32591 | 1 | — | 0470-statistics-2.js |
| statsNow | 32597 | 1 | — | 0470-statistics-2.js |
| statsWith | 32604 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32616 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32639 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32653 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33403 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33407 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33408 | 1 | — | 0470-statistics-2.js |
| unitKind | 33419 | 1 | — | 0470-statistics-2.js |
| convUnits | 33422 | 1 | — | 0470-statistics-2.js |
| unitShort | 33424 | 1 | — | 0470-statistics-2.js |
| unitName | 33426 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33428 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33429 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33431 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33433 | 4 | — | 0470-statistics-2.js |
| plainText | 33443 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33445 | 6 | — | 0470-statistics-2.js |
| currencySign | 33452 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33459 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33461 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33464 | 1 | — | 0470-statistics-2.js |
| unitParts | 33466 | 12 | — | 0470-statistics-2.js |
| unitWords | 33479 | 1 | — | 0470-statistics-2.js |
| unitFind | 33481 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33503 | 33 | — | 0470-statistics-2.js |
| openConverter | 33538 | 5 | — | 0470-statistics-2.js |
| convertPane | 33550 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33557 | 248 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34011 | 1 | — | 0480-tools-1.js |
| toolMatches | 34012 | 6 | — | 0480-tools-1.js |
| toolTexts | 34023 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34036 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34045 | 4 | — | 0480-tools-1.js |
| toolMoment | 34054 | 1 | — | 0480-tools-1.js |
| toolCopy | 34055 | 1 | — | 0480-tools-1.js |
| toolKeep | 34056 | 1 | — | 0480-tools-1.js |
| toolMemo | 34058 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34059 | 1 | — | 0480-tools-1.js |
| itApi | 34060 | 8 | — | 0480-tools-1.js |
| loadCAD | 34069 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34075 | 4 | — | 0480-tools-1.js |
| cadApi | 34079 | 12 | — | 0480-tools-1.js |
| openCAD | 34091 | 4 | — | 0480-tools-1.js |
| pickCad | 34097 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34122 | 8 | — | 0480-tools-1.js |
| cadArrived | 34130 | 26 | — | 0480-tools-1.js |
| loadAR | 34157 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34160 | 4 | — | 0480-tools-1.js |
| arApi | 34166 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34173 | 3 | — | 0480-tools-1.js |
| loadTech | 34179 | 4 | — | 0480-tools-1.js |
| jsonOf | 34183 | 1 | — | 0480-tools-1.js |
| techApi | 34184 | 23 | — | 0480-tools-1.js |
| openTech | 34207 | 3 | — | 0480-tools-1.js |
| openToolLine | 34211 | 1 | — | 0480-tools-1.js |
| itKindOf | 34216 | 17 | — | 0480-tools-1.js |
| itWork | 34233 | 4 | — | 0480-tools-1.js |
| itPreview | 34238 | 8 | — | 0480-tools-1.js |
| itCommit | 34247 | 13 | — | 0480-tools-1.js |
| updateItBand | 34263 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34279 | 3 | — | 0480-tools-1.js |
| useTool | 34282 | 11 | — | 0480-tools-1.js |
| toolRow | 34293 | 5 | — | 0480-tools-1.js |
| openTools | 34298 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34364 | 2 | — | 0480-tools-1.js |
| PV | 34367 | 23 | — | 0480-tools-1.js |
| PHYS | 34392 | 146 | — | 0480-tools-1.js |
| sigDigits | 34539 | 8 | — | 0480-tools-1.js |
| sigRound | 34551 | 16 | — | 0480-tools-1.js |
| unitShow | 34568 | 1 | — | 0480-tools-1.js |
| supNum | 34569 | 1 | — | 0480-tools-1.js |
| unitDim | 34572 | 8 | — | 0480-tools-1.js |
| closedExpr | 34583 | 1 | — | 0480-tools-1.js |
| physValue | 34584 | 16 | — | 0480-tools-1.js |
| physParse | 34601 | 6 | — | 0480-tools-1.js |
| physAsk | 34620 | 1 | — | 0480-tools-1.js |
| physGate | 34622 | 21 | — | 0480-tools-1.js |
| physSolve | 34643 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34695 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34892 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34893 | 1 | — | 0480-tools-1.js |
| prRng | 34896 | 5 | — | 0480-tools-1.js |
| prGcd | 34901 | 1 | — | 0480-tools-1.js |
| prQ | 34902 | 1 | — | 0480-tools-1.js |
| prQtext | 34903 | 1 | — | 0480-tools-1.js |
| prPoly | 34906 | 9 | — | 0480-tools-1.js |
| prMake | 34916 | 75 | — | 0480-tools-1.js |
| prSteps | 34992 | 1 | — | 0480-tools-1.js |
| prAsk | 34993 | 6 | — | 0480-tools-1.js |
| prAnswer | 35000 | 8 | — | 0480-tools-1.js |
| prParts | 35009 | 7 | — | 0480-tools-1.js |
| prJudge | 35017 | 23 | — | 0480-tools-1.js |
| prHint | 35041 | 11 | — | 0480-tools-1.js |
| prRedo | 35052 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35053 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35054 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35058 | 2 | — | 0480-tools-1.js |
| prIsIT | 35060 | 1 | — | 0480-tools-1.js |
| prSub | 35061 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35062 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35063 | 76 | — | 0480-tools-1.js |
| prAskIT | 35139 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35165 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35177 | 18 | — | 0480-tools-1.js |
| prHintIT | 35196 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35224 | 32 | — | 0480-tools-1.js |
| itGoName | 35372 | 6 | — | 0490-tools-2.js |
| itGo | 35378 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35383 | 23 | — | 0490-tools-2.js |
| openITIndex | 35406 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35420 | 13 | — | 0490-tools-2.js |
| prPrint | 35433 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35443 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35553 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35637 | 1 | — | 0490-tools-2.js |
| cardOf | 35646 | 1 | — | 0490-tools-2.js |
| levelName | 35647 | 1 | — | 0490-tools-2.js |
| openLearn | 35648 | 30 | — | 0490-tools-2.js |
| cardGraph | 35679 | 37 | — | 0490-tools-2.js |
| cardExample | 35720 | 18 | — | 0490-tools-2.js |
| cardSection | 35738 | 1 | — | 0490-tools-2.js |
| symLearned | 35755 | 1 | — | 0490-tools-2.js |
| symDictInto | 35756 | 25 | — | 0490-tools-2.js |
| symExample | 35785 | 7 | — | 0490-tools-2.js |
| symSlider | 35793 | 28 | — | 0490-tools-2.js |
| openSymCard | 35822 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35849 | 33 | — | 0490-tools-2.js |
| openCard | 35883 | 34 | — | 0490-tools-2.js |
| autoArgs | 35918 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35919 | 27 | — | 0490-tools-2.js |
| keyWhere | 35950 | 8 | — | 0490-tools-2.js |
| howShown | 35958 | 1 | — | 0490-tools-2.js |
| howGo | 35959 | 1 | — | 0490-tools-2.js |
| howRow | 35960 | 9 | — | 0490-tools-2.js |
| cardForLine | 35970 | 24 | — | 0490-tools-2.js |
| cardKeys | 35995 | 1 | — | 0490-tools-2.js |
| cardHow | 36000 | 7 | — | 0490-tools-2.js |
| lsE | 36008 | 1 | — | 0490-tools-2.js |
| lsS | 36009 | 1 | — | 0490-tools-2.js |
| ownText | 36011 | 1 | — | 0490-tools-2.js |
| lessonFill | 36022 | 10 | — | 0490-tools-2.js |
| prHow | 36034 | 1 | — | 0490-tools-2.js |
| unitSheet | 36037 | 10 | — | 0490-tools-2.js |
| newestLine | 36050 | 1 | — | 0490-tools-2.js |
| openToolId | 36051 | 1 | — | 0490-tools-2.js |
| open3dTry | 36052 | 7 | — | 0490-tools-2.js |
| needLine | 36059 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36060 | 36 | — | 0490-tools-2.js |
| openAppCard | 36096 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36115 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36120 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36128 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36140 | 8 | — | 0500-lists.js |
| openLists | 36148 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36172 | 2 | — | 0510-result-actions.js |
| copyActs | 36174 | 1 | — | 0510-result-actions.js |
| valueSheet | 36175 | 6 | — | 0510-result-actions.js |
| resultSheet | 36189 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36202 | 7 | — | 0510-result-actions.js |
| keepResult | 36217 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36227 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36403 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36611 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36653 | 1 | — | 0520-settings.js |
| updateChips | 36654 | 12 | — | 0520-settings.js |
| fitBar | 36674 | 6 | — | 0520-settings.js |
| fitEntry | 36699 | 27 | — | 0520-settings.js |
| fieldInSight | 36728 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36738 | 10 | — | 0520-settings.js |
| precisionOther | 36749 | 6 | — | 0520-settings.js |
| cycle | 36755 | 7 | — | 0520-settings.js |
| quickNow | 36766 | 1 | — | 0520-settings.js |
| quickSheet | 36767 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36789 | 6 | — | 0520-settings.js |
| saveSettings | 36800 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36818 | 5 | — | 0530-about.js |
| shareApp | 36824 | 6 | — | 0530-about.js |
| sendFeedback | 36832 | 9 | — | 0530-about.js |
| openAbout | 36841 | 51 | — | 0530-about.js |
| loadLicenses | 36893 | 10 | — | 0530-about.js |
| openLicenses | 36903 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36932 | 1 | — | 0540-pro.js |
| proPrompt | 36938 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36975 | 5 | — | 0540-pro.js |
| openTerms | 36983 | 1 | — | 0540-pro.js |
| cautionLine | 36989 | 4 | — | 0540-pro.js |
| joinSentences | 36994 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36999 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37011 | 1 | — | 0540-pro.js |
| PRO_LINE | 37013 | 24 | — | 0540-pro.js |
| PRO_INFO | 37038 | 32 | — | 0540-pro.js |
| proFeatures | 37074 | 7 | — | 0540-pro.js |
| proIco | 37104 | 6 | — | 0540-pro.js |
| freeFeatures | 37111 | 6 | — | 0540-pro.js |
| openPro | 37117 | 7 | — | 0540-pro.js |
| proStrip | 37128 | 18 | — | 0540-pro.js |
| fillPro | 37146 | 78 | — | 0540-pro.js |
| buyPro | 37224 | 4 | — | 0540-pro.js |
| restorePro | 37228 | 5 | — | 0540-pro.js |
| proChanged | 37234 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37250 | 30 | — | 0550-export.js |
| plainNumber | 37285 | 4 | — | 0550-export.js |
| clearHistImport | 37297 | 4 | histImport | 0550-export.js |
| importHistory | 37301 | 6 | histImport | 0550-export.js |
| csvContext | 37322 | 6 | — | 0550-export.js |
| readContext | 37328 | 13 | — | 0550-export.js |
| mapSnapshot | 37341 | 1 | — | 0550-export.js |
| fitFormOk | 37346 | 1 | — | 0550-export.js |
| histArith | 37347 | 1 | — | 0550-export.js |
| histValueOk | 37348 | 1 | — | 0550-export.js |
| saysExact | 37351 | 1 | — | 0550-export.js |
| keptValueOk | 37352 | 1 | — | 0550-export.js |
| histDec | 37360 | 1 | — | 0550-export.js |
| histKindCell | 37368 | 1 | — | 0550-export.js |
| histValueCell | 37376 | 1 | — | 0550-export.js |
| histSolFits | 37379 | 9 | — | 0550-export.js |
| histValueFits | 37391 | 21 | — | 0550-export.js |
| histToolFromFile | 37416 | 15 | — | 0550-export.js |
| exprForm | 37435 | 1 | — | 0550-export.js |
| histKeyExpr | 37436 | 1 | — | 0550-export.js |
| histFromComma | 37438 | 7 | — | 0550-export.js |
| histFromFile | 37449 | 6 | — | 0550-export.js |
| histExprFromFile | 37458 | 4 | — | 0550-export.js |
| histMinute | 37464 | 1 | — | 0550-export.js |
| histFileSame | 37477 | 23 | — | 0550-export.js |
| histAnswerKey | 37503 | 6 | — | 0550-export.js |
| histSameLine | 37512 | 2 | — | 0550-export.js |
| renumberRead | 37518 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37533 | 6 | — | 0550-export.js |
| parseHistoryFile | 37540 | 94 | — | 0550-export.js |
| histCsvKey | 37659 | 1 | — | 0550-export.js |
| readHistoryFile | 37668 | 85 | histPinned | 0550-export.js |
| historyFileText | 37757 | 1 | — | 0550-export.js |
| exportHistory | 37760 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37791 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37796 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37804 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37814 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37820 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37829 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37847 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37877 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37900 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37907 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37944 | 7 | — | 0570-back-pause.js |
| resetKeys | 37955 | 5 | — | 0570-back-pause.js |
| resetSheet | 37960 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37985 | 12 | — | 0570-back-pause.js |
| undoReady | 37999 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38003 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38005 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38008 | 7 | — | 0570-back-pause.js |
| resetAll | 38015 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38045 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38054 | 23 | — | 0570-back-pause.js |
| defsOf | 38077 | 1 | — | 0570-back-pause.js |
| namesGone | 38079 | 10 | — | 0570-back-pause.js |
| putBackLater | 38092 | 7 | — | 0570-back-pause.js |
| lostSheet | 38101 | 10 | — | 0570-back-pause.js |
| resetUndo | 38111 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38172 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38181 | 4 | — | 0570-back-pause.js |
| plainObj | 38185 | 1 | — | 0570-back-pause.js |
| keptInner | 38187 | 1 | — | 0570-back-pause.js |
| nameOk | 38189 | 1 | — | 0570-back-pause.js |
| textOk | 38190 | 1 | — | 0570-back-pause.js |
| defVarOk | 38191 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38192 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38195 | 2 | — | 0570-back-pause.js |
| backupValue | 38198 | 57 | — | 0570-back-pause.js |
| backupCheck | 38258 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38307 | 4 | — | 0570-back-pause.js |
| utf8Size | 38332 | 10 | — | 0570-back-pause.js |
| megabytes | 38342 | 1 | — | 0570-back-pause.js |
| groupedInt | 38343 | 1 | — | 0570-back-pause.js |
| backupOver | 38345 | 35 | — | 0570-back-pause.js |
| backupData | 38381 | 24 | — | 0570-back-pause.js |
| backupExport | 38405 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38442 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38456 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38474 | 13 | — | 0570-back-pause.js |
| backupArrived | 38488 | 7 | — | 0570-back-pause.js |
| backupSheet | 38496 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38526 | 1 | — | 0570-back-pause.js |
| defineEach | 38528 | 13 | — | 0570-back-pause.js |
| backupApply | 38541 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38592 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38593 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38626 | 3 | — | 0580-boot.js |
| activeSkin | 38629 | 1 | — | 0580-boot.js |
| skinFace | 38631 | 6 | — | 0580-boot.js |
| openSettingAt | 38638 | 8 | — | 0580-boot.js |
| openThemes | 38647 | 5 | — | 0580-boot.js |
| closeSkinTip | 38657 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38658 | 21 | skinTip | 0580-boot.js |
| tellBars | 38682 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38692 | 7 | — | 0580-boot.js |
| addKeyHint | 38700 | 4 | — | 0580-boot.js |
| syncKeyHints | 38704 | 6 | — | 0580-boot.js |
| fitKeyHints | 38712 | 13 | — | 0580-boot.js |
| applyTheme | 38726 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38757 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38782 | 19 | — | 0580-boot.js |
| chooseLanguage | 38804 | 5 | — | 0580-boot.js |
| langAutoLabel | 38810 | 5 | — | 0580-boot.js |
| langAutoNote | 38815 | 1 | — | 0580-boot.js |
| setLanguage | 38816 | 25 | — | 0580-boot.js |
| boot | 38865 | 29 | — | 0580-boot.js |
| startupMark | 38899 | 8 | — | 0580-boot.js |
| startEngine | 38907 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
