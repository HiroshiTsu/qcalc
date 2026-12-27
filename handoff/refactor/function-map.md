# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,982、ページの関数の一番上の関数 1,781、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24569 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32649 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31665 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25986 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5705 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33559 | 253 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24313 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27430 | 223 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29472 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14652 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36410 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18015 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26645 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23398 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9660 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20704 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34702 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22391 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21476 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18238 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23190 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12093 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31261 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27803 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18802 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34399 | 146 | tools | 0480-tools-1.js |
| revShells | 17494 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17758 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5017 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15356 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12262 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1862 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2857 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1684 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11402 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1869 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2362 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27984 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8776 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2824 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28097 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31537 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1866 | 57 | 2 | keepLine, releaseKept |
| histSel | 1844 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1871 | 8 | 2 | liveCell, liveCellOff |
| page | 2153 | 8 | 2 | setPage, settingsChanged |
| sugData | 13404 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1846 | 5 | 2 | memAdd, memOp |
| backupTip | 38603 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1844 | 4 | 2 | closeNews, showNews |
| fromBand | 1872 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5634 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5634 | 3 | 2 | commit, commitWork |
| skinTip | 38668 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1844 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1871 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1942 | 2 | 2 | autoFold, foldKeys |
| refitT | 849 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 933 | 1 | 2 | openSettings, saveSettings |
| livePending | 1870 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5634 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12751 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13404 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37301 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 37911 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 28894 | 4 | 1 | digitsMark |
| histReveal | 1875 | 3 | 1 | revealHistLine |
| pinch | 2002 | 3 | 1 | bindPinch |
| engineName | 36815 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1870 | 2 | 1 | showPreview |
| progEl | 2534 | 2 | 1 | progBand |
| rpnEl | 2734 | 2 | 1 | rpnPaint |
| previewTimer | 3577 | 2 | 1 | exprChanged |
| busyTimer | 5634 | 2 | 1 | commitWork |
| flashTimer | 5999 | 2 | 1 | flashRecorded |
| iRad | 15762 | 2 | 1 | computeCurveSolid |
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
| inputNotes | 3789 | 72 | — | 0090-elements-2.js |
| withNotes | 3863 | 10 | — | 0090-elements-2.js |
| previewFor | 3875 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3900 | 9 | — | 0090-elements-2.js |
| previewRefs | 3912 | 9 | — | 0090-elements-2.js |
| runPreview | 3921 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3960 | 17 | — | 0090-elements-2.js |
| resultOf | 3979 | 1 | — | 0090-elements-2.js |
| shownText | 3980 | 6 | — | 0090-elements-2.js |
| displayResult | 3986 | 7 | — | 0090-elements-2.js |
| copyResultText | 3995 | 5 | — | 0090-elements-2.js |
| latexOf | 4003 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4037 | 20 | — | 0090-elements-2.js |
| ungroupText | 4059 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4065 | 4 | — | 0090-elements-2.js |
| resultText | 4069 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4080 | 40 | — | 0090-elements-2.js |
| supText | 4133 | 1 | — | 0090-elements-2.js |
| topApprox | 4135 | 13 | — | 0090-elements-2.js |
| answerWords | 4151 | 6 | — | 0090-elements-2.js |
| resultLines | 4158 | 7 | — | 0090-elements-2.js |
| hasUnits | 4166 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4172 | 7 | — | 0090-elements-2.js |
| numberNodes | 4182 | 41 | — | 0090-elements-2.js |
| plainInto | 4224 | 14 | — | 0090-elements-2.js |
| groupText | 4244 | 14 | — | 0090-elements-2.js |
| mathWords | 4262 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4326 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4357 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4394 | 7 | — | 0090-elements-2.js |
| showResult | 4401 | 20 | — | 0090-elements-2.js |
| showReply | 4421 | 1 | — | 0090-elements-2.js |
| fitLines | 4424 | 33 | — | 0090-elements-2.js |
| isMathWord | 4460 | 1 | — | 0090-elements-2.js |
| mathResult | 4463 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4674 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4675 | 6 | — | 0090-elements-2.js |
| argName | 4761 | 8 | — | 0090-elements-2.js |
| argNames | 4769 | 1 | — | 0090-elements-2.js |
| kindText | 4770 | 7 | — | 0090-elements-2.js |
| localMessage | 4779 | 16 | — | 0090-elements-2.js |
| sayable | 4803 | 1 | — | 0090-elements-2.js |
| POLE | 4804 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4805 | 1 | — | 0090-elements-2.js |
| typedCall | 4807 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4811 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4822 | 1 | — | 0100-giac-1.js |
| casKind | 4826 | 4 | — | 0100-giac-1.js |
| lateReply | 4830 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4832 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4845 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4846 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4856 | 7 | — | 0100-giac-1.js |
| casHint | 4864 | 13 | — | 0100-giac-1.js |
| casLoad | 4880 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4884 | 9 | — | 0100-giac-1.js |
| casFailText | 4895 | 1 | — | 0100-giac-1.js |
| casPlain | 4902 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4903 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4908 | 6 | — | 0100-giac-1.js |
| casChecks | 4917 | 1 | — | 0100-giac-1.js |
| casSame | 4918 | 1 | — | 0100-giac-1.js |
| casClose | 4918 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4919 | 1 | — | 0100-giac-1.js |
| casCheck | 4919 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4926 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4956 | 21 | — | 0100-giac-1.js |
| casAngled | 4982 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4988 | 16 | — | 0100-giac-1.js |
| casSigned | 5007 | 9 | — | 0100-giac-1.js |
| casTry | 5017 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5165 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5188 | 64 | — | 0100-giac-1.js |
| whyNone | 5253 | 6 | — | 0100-giac-1.js |
| topArgs | 5260 | 10 | — | 0100-giac-1.js |
| orderNote | 5272 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5275 | 1 | — | 0100-giac-1.js |
| engineForm | 5276 | 1 | — | 0100-giac-1.js |
| exactAgain | 5287 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5298 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5336 | 15 | — | 0100-giac-1.js |
| quantityName | 5351 | 1 | — | 0100-giac-1.js |
| dimText | 5353 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5365 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5375 | 11 | — | 0100-giac-1.js |
| targetOf | 5387 | 19 | — | 0100-giac-1.js |
| dimSum | 5407 | 1 | — | 0100-giac-1.js |
| powersOf | 5408 | 1 | — | 0100-giac-1.js |
| sourceOf | 5410 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5429 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5430 | 1 | — | 0100-giac-1.js |
| otherKind | 5431 | 1 | — | 0100-giac-1.js |
| nearKind | 5434 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5484 | 25 | — | 0100-giac-1.js |
| showPreview | 5517 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5529 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5530 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5531 | 39 | — | 0100-giac-1.js |
| inchHint | 5573 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5587 | 1 | — | 0100-giac-1.js |
| symbolNote | 5590 | 21 | — | 0100-giac-1.js |
| inNote | 5612 | 4 | — | 0100-giac-1.js |
| inchNote | 5616 | 10 | — | 0100-giac-1.js |
| cutMessage | 5627 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5649 | 1 | — | 0100-giac-1.js |
| fieldStep | 5650 | 1 | — | 0100-giac-1.js |
| later | 5651 | 1 | — | 0100-giac-1.js |
| waits | 5652 | 1 | — | 0100-giac-1.js |
| commit | 5673 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5692 | 7 | — | 0100-giac-1.js |
| exactCame | 5702 | 3 | — | 0100-giac-1.js |
| commitWork | 5705 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5991 | 1 | — | 0100-giac-1.js |
| keptStale | 5992 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5996 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6000 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6010 | 12 | — | 0100-giac-1.js |
| keepLine | 6022 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6063 | 20 | — | 0100-giac-1.js |
| releaseKept | 6085 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6117 | 1 | — | 0100-giac-1.js |
| keptCut | 6124 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6175 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6200 | 14 | defCount | 0100-giac-1.js |
| saveArgs | 6232 | 16 | — | 0100-giac-1.js |
| definitionMade | 6248 | 27 | — | 0100-giac-1.js |
| setInput | 6275 | 12 | — | 0100-giac-1.js |
| hasAns | 6293 | 1 | — | 0110-giac-2.js |
| ansResolved | 6294 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6315 | 7 | — | 0110-giac-2.js |
| announce | 6347 | 7 | — | 0110-giac-2.js |
| formBoxes | 6380 | 1 | — | 0110-giac-2.js |
| cfRow | 6382 | 1 | — | 0110-giac-2.js |
| cfCol | 6383 | 1 | — | 0110-giac-2.js |
| cfOp | 6384 | 1 | — | 0110-giac-2.js |
| cfBig | 6385 | 1 | — | 0110-giac-2.js |
| cfT | 6386 | 1 | — | 0110-giac-2.js |
| cfLbl | 6387 | 1 | — | 0110-giac-2.js |
| textWidth | 6487 | 1 | — | 0110-giac-2.js |
| cfTeX | 6489 | 1 | — | 0110-giac-2.js |
| renderTeX | 6490 | 4 | — | 0110-giac-2.js |
| scanBox | 6498 | 11 | — | 0110-giac-2.js |
| boxText | 6510 | 5 | — | 0110-giac-2.js |
| asUnknown | 6518 | 5 | — | 0110-giac-2.js |
| formUnknown | 6526 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6528 | 9 | — | 0110-giac-2.js |
| formVar | 6538 | 5 | — | 0110-giac-2.js |
| formValue | 6543 | 10 | — | 0110-giac-2.js |
| eqNames | 6554 | 4 | — | 0110-giac-2.js |
| countEq | 6558 | 1 | — | 0110-giac-2.js |
| formProblems | 6560 | 36 | — | 0110-giac-2.js |
| formMissing | 6597 | 9 | — | 0110-giac-2.js |
| openForm | 6607 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6730 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6792 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6816 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6866 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6870 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6905 | 7 | — | 0110-giac-2.js |
| showCellPos | 6912 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6917 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6946 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6956 | 1 | — | 0110-giac-2.js |
| buildEquations | 6957 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6991 | 2 | — | 0110-giac-2.js |
| removeEquation | 6993 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7004 | 6 | — | 0110-giac-2.js |
| eqSide | 7011 | 5 | — | 0110-giac-2.js |
| solveExpr | 7016 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7030 | 4 | — | 0110-giac-2.js |
| closeForm | 7034 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7046 | 4 | — | 0110-giac-2.js |
| focusBox | 7053 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7062 | 11 | — | 0110-giac-2.js |
| formEnter | 7076 | 17 | — | 0110-giac-2.js |
| formChanged | 7093 | 68 | — | 0110-giac-2.js |
| revealResult | 7165 | 14 | — | 0110-giac-2.js |
| formInsert | 7180 | 17 | — | 0110-giac-2.js |
| formCalculate | 7197 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7230 | 8 | — | 0110-giac-2.js |
| formRestore | 7238 | 8 | — | 0110-giac-2.js |
| formRemember | 7247 | 19 | — | 0110-giac-2.js |
| keepDraft | 7269 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7274 | 5 | — | 0110-giac-2.js |
| formStep | 7280 | 14 | — | 0110-giac-2.js |
| formClear | 7294 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7305 | 23 | — | 0110-giac-2.js |
| matrixCells | 7329 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7339 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7352 | 8 | — | 0110-giac-2.js |
| tableIn | 7369 | 18 | — | 0110-giac-2.js |
| splitRow | 7387 | 1 | — | 0110-giac-2.js |
| pasteValue | 7403 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7411 | 10 | — | 0110-giac-2.js |
| pastedValues | 7422 | 7 | — | 0110-giac-2.js |
| pastedCells | 7430 | 8 | — | 0110-giac-2.js |
| pasteText | 7440 | 6 | — | 0110-giac-2.js |
| clipApi | 7449 | 1 | — | 0110-giac-2.js |
| clipShow | 7452 | 4 | — | 0110-giac-2.js |
| clipLook | 7456 | 8 | — | 0110-giac-2.js |
| clipPaste | 7464 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7477 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7546 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7555 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7584 | 27 | — | 0110-giac-2.js |
| parseBlock | 7612 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7626 | 21 | — | 0110-giac-2.js |
| formPaste | 7647 | 28 | — | 0110-giac-2.js |
| splitTop | 7677 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7688 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7731 | 9 | — | 0110-giac-2.js |
| hasX | 7746 | 1 | — | 0110-giac-2.js |
| r6 | 7747 | 1 | — | 0110-giac-2.js |
| eqVars | 7748 | 4 | — | 0110-giac-2.js |
| formGraphable | 7752 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7772 | 12 | — | 0110-giac-2.js |
| around | 7784 | 1 | — | 0110-giac-2.js |
| pairText | 7785 | 1 | — | 0110-giac-2.js |
| formGraph | 7786 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7870 | 11 | — | 0120-giac-3.js |
| plotSystem | 7882 | 15 | — | 0120-giac-3.js |
| matrixRows | 7908 | 15 | — | 0120-giac-3.js |
| graphRoute | 7923 | 39 | — | 0120-giac-3.js |
| graphOf | 7962 | 23 | — | 0120-giac-3.js |
| graphLabel | 7986 | 2 | — | 0120-giac-3.js |
| plottable | 7993 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8002 | 1 | — | 0120-giac-3.js |
| beforeClose | 8004 | 4 | — | 0120-giac-3.js |
| selectBox | 8010 | 17 | — | 0120-giac-3.js |
| firstPart | 8029 | 1 | — | 0120-giac-3.js |
| referenceParts | 8043 | 1 | — | 0120-giac-3.js |
| referenceText | 8044 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8045 | 1 | — | 0120-giac-3.js |
| lineRefs | 8047 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8048 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8075 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8097 | 1 | — | 0120-giac-3.js |
| asValue | 8100 | 1 | — | 0120-giac-3.js |
| refsPut | 8102 | 23 | — | 0120-giac-3.js |
| putAns | 8131 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8142 | 1 | — | 0120-giac-3.js |
| isOwnName | 8153 | 1 | — | 0120-giac-3.js |
| ansApart | 8154 | 1 | — | 0120-giac-3.js |
| ansFixed | 8155 | 12 | — | 0120-giac-3.js |
| ansNot | 8167 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8181 | 1 | — | 0120-giac-3.js |
| hasConstant | 8214 | 4 | — | 0120-giac-3.js |
| rowValue | 8219 | 9 | — | 0120-giac-3.js |
| insertText | 8232 | 1 | — | 0120-giac-3.js |
| wrapValue | 8233 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8236 | 7 | — | 0120-giac-3.js |
| roundHowText | 8244 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8250 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8256 | 1 | — | 0120-giac-3.js |
| sureZeros | 8261 | 5 | — | 0120-giac-3.js |
| farFrom | 8267 | 8 | — | 0120-giac-3.js |
| halfUlp | 8276 | 1 | — | 0120-giac-3.js |
| keptValue | 8284 | 10 | — | 0120-giac-3.js |
| applyUnc | 8296 | 1 | — | 0120-giac-3.js |
| settlePM | 8301 | 1 | — | 0120-giac-3.js |
| settleUnc | 8306 | 23 | — | 0120-giac-3.js |
| pmRight | 8346 | 1 | — | 0120-giac-3.js |
| lossKind | 8347 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8362 | 1 | — | 0120-giac-3.js |
| lossFound | 8366 | 18 | — | 0120-giac-3.js |
| settleLoss | 8386 | 35 | — | 0120-giac-3.js |
| lossPreview | 8423 | 6 | — | 0120-giac-3.js |
| decParts | 8431 | 1 | — | 0120-giac-3.js |
| sigDigits | 8433 | 1 | — | 0120-giac-3.js |
| roundSig | 8435 | 1 | — | 0120-giac-3.js |
| decAgree | 8437 | 1 | — | 0120-giac-3.js |
| curPrecision | 8439 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8443 | 1 | — | 0120-giac-3.js |
| ansBack | 8459 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8477 | 1 | — | 0120-giac-3.js |
| bigGet | 8483 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8486 | 1 | — | 0120-giac-3.js |
| bigTried | 8487 | 1 | — | 0120-giac-3.js |
| hpGet | 8488 | 1 | — | 0120-giac-3.js |
| selUnc | 8492 | 5 | — | 0120-giac-3.js |
| lineUsable | 8498 | 1 | — | 0120-giac-3.js |
| refApprox | 8500 | 7 | — | 0120-giac-3.js |
| refineRefs | 8511 | 36 | — | 0120-giac-3.js |
| askExact | 8557 | 8 | — | 0120-giac-3.js |
| askValue | 8565 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8575 | 23 | — | 0120-giac-3.js |
| knowSure | 8600 | 26 | — | 0120-giac-3.js |
| sureRefs | 8627 | 6 | — | 0120-giac-3.js |
| lineAgain | 8638 | 1 | — | 0120-giac-3.js |
| ungrouped | 8639 | 1 | — | 0120-giac-3.js |
| bigExact | 8640 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8681 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8693 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8699 | 4 | — | 0120-giac-3.js |
| insertResult | 8704 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8743 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8752 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8754 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8760 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8761 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8769 | 1 | — | 0120-giac-3.js |
| renderHistory | 8777 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8816 | 4 | — | 0120-giac-3.js |
| drawOlder | 8820 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8835 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8839 | 12 | — | 0120-giac-3.js |
| historyItem | 8852 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8915 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8941 | 16 | — | 0120-giac-3.js |
| oneItems | 8964 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8965 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8966 | 11 | — | 0120-giac-3.js |
| oneLines | 8977 | 14 | — | 0120-giac-3.js |
| edgeFade | 8993 | 6 | — | 0120-giac-3.js |
| fadeSel | 9003 | 1 | — | 0120-giac-3.js |
| fadesIn | 9004 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9017 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9029 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9060 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9112 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9113 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9121 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9156 | 1 | — | 0120-giac-3.js |
| historyMenu | 9157 | 93 | — | 0120-giac-3.js |
| functionOfX | 9253 | 8 | — | 0120-giac-3.js |
| outerParens | 9262 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9281 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9340 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9350 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9360 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9373 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9378 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9390 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9392 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9405 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9408 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9428 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9434 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9435 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9442 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9472 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9473 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9477 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9495 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9613 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9660 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9851 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9913 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9948 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9969 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11083 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11097 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11100 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11106 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11107 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11124 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11128 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11129 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11141 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11151 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11213 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11253 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11386 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11428 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11435 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11436 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11448 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11449 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11450 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11451 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11457 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11483 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11497 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11504 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11520 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11588 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11630 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11639 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11648 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11657 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11667 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11683 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11691 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11697 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11713 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11718 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11730 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11731 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11733 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11736 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11742 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11755 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11756 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11758 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11765 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11783 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11794 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11799 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11813 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11829 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11836 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11844 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11845 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11894 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11896 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11943 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11961 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11969 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11990 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11991 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 12004 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12020 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12054 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12068 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12075 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12076 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12088 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12093 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12254 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12264 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12282 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12291 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12312 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12318 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12339 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12345 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12355 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12370 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12402 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12407 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12446 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12476 | 4 | — | 0150-a-line-of-the.js |
| layers | 12480 | 17 | — | 0150-a-line-of-the.js |
| panel | 12499 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12544 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12619 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12627 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12644 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12695 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12725 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12752 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12757 | 14 | — | 0160-examples.js |
| runStarter | 12771 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12781 | 1 | — | 0160-examples.js |
| useExample | 12923 | 4 | — | 0160-examples.js |
| openExamples | 12927 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12963 | 8 | — | 0170-catalogs.js |
| readCatalog | 12971 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13025 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13033 | 7 | — | 0170-catalogs.js |
| catName | 13081 | 1 | — | 0170-catalogs.js |
| openCatalog | 13243 | 68 | — | 0170-catalogs.js |
| localName | 13316 | 8 | — | 0170-catalogs.js |
| catalogRow | 13324 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13364 | 6 | — | 0170-catalogs.js |
| argSep | 13372 | 1 | — | 0170-catalogs.js |
| syntaxText | 13373 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13384 | 4 | — | 0170-catalogs.js |
| useItem | 13388 | 5 | — | 0170-catalogs.js |
| unitText | 13431 | 5 | — | 0170-catalogs.js |
| loadSugData | 13436 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13443 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13471 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13487 | 15 | — | 0170-catalogs.js |
| unitsIn | 13504 | 14 | — | 0170-catalogs.js |
| unitNote | 13518 | 1 | — | 0170-catalogs.js |
| conversionChips | 13546 | 13 | — | 0170-catalogs.js |
| nameChips | 13561 | 40 | — | 0170-catalogs.js |
| unitCategory | 13602 | 4 | — | 0170-catalogs.js |
| showSuggest | 13606 | 11 | — | 0170-catalogs.js |
| applySuggest | 13618 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13645 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13687 | 62 | — | 0170-catalogs.js |
| argContext | 13755 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13773 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13810 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13842 | 1 | — | 0180-plot.js |
| topParts | 13844 | 12 | — | 0180-plot.js |
| topEquals | 13857 | 9 | — | 0180-plot.js |
| polarText | 13867 | 1 | — | 0180-plot.js |
| lineItems | 13869 | 28 | — | 0180-plot.js |
| equal2dKey | 13901 | 1 | — | 0180-plot.js |
| equal2dFor | 13902 | 9 | — | 0180-plot.js |
| plotItems | 13911 | 7 | — | 0180-plot.js |
| itemDefines | 13921 | 1 | — | 0180-plot.js |
| boxKind | 13936 | 1 | — | 0180-plot.js |
| tRange | 13938 | 1 | — | 0180-plot.js |
| sampleCurve | 13940 | 28 | — | 0180-plot.js |
| marchCells | 13970 | 48 | — | 0180-plot.js |
| gridAxis | 14018 | 1 | — | 0180-plot.js |
| computeImplicit | 14020 | 50 | — | 0180-plot.js |
| implicitWindow | 14071 | 8 | — | 0180-plot.js |
| shownExpr | 14082 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14094 | 1 | — | 0190-sliders.js |
| fkLetters | 14097 | 4 | — | 0190-sliders.js |
| sliderLetters | 14101 | 10 | — | 0190-sliders.js |
| withSliders | 14112 | 4 | — | 0190-sliders.js |
| sliderOf | 14119 | 9 | — | 0190-sliders.js |
| sliderSet | 14128 | 5 | — | 0190-sliders.js |
| sliderValues | 14133 | 5 | — | 0190-sliders.js |
| sliderShown | 14138 | 1 | — | 0190-sliders.js |
| sliderBox | 14141 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14269 | 22 | — | 0190-sliders.js |
| sliderGif | 14293 | 39 | — | 0190-sliders.js |
| frameWithBand | 14333 | 12 | — | 0190-sliders.js |
| closedCurve | 14347 | 6 | — | 0190-sliders.js |
| selfCrossings | 14359 | 35 | — | 0190-sliders.js |
| crossesItself | 14394 | 40 | — | 0190-sliders.js |
| polarCover | 14443 | 42 | — | 0190-sliders.js |
| overlapShare | 14485 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14525 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14556 | 1 | — | 0190-sliders.js |
| curveValue | 14557 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14578 | 23 | — | 0190-sliders.js |
| computeCurves | 14601 | 12 | — | 0190-sliders.js |
| curvesBox | 14614 | 8 | — | 0190-sliders.js |
| drawCurves | 14622 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14642 | 10 | — | 0190-sliders.js |
| openPlot | 14652 | 213 | — | 0190-sliders.js |
| openPlotWith | 14873 | 30 | — | 0190-sliders.js |
| askEngine | 14908 | 4 | — | 0190-sliders.js |
| askNumber | 14917 | 4 | — | 0190-sliders.js |
| askText | 14923 | 1 | — | 0190-sliders.js |
| withoutC | 14927 | 8 | — | 0190-sliders.js |
| applyPending | 14936 | 45 | — | 0190-sliders.js |
| compute | 14981 | 98 | — | 0190-sliders.js |
| autoView | 15079 | 50 | — | 0190-sliders.js |
| ctlRoom | 15130 | 4 | — | 0190-sliders.js |
| withoutRoom | 15135 | 5 | — | 0190-sliders.js |
| gifRoom | 15141 | 5 | — | 0190-sliders.js |
| niceStep | 15146 | 6 | — | 0190-sliders.js |
| fmt | 15153 | 7 | — | 0190-sliders.js |
| gridValues | 15162 | 8 | — | 0190-sliders.js |
| viewOk | 15171 | 4 | — | 0190-sliders.js |
| draw | 15175 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15286 | 27 | — | 0190-sliders.js |
| shortValue | 15315 | 10 | — | 0190-sliders.js |
| zoom | 15325 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15356 | 134 | — | 0190-sliders.js |
| showPoint | 15490 | 22 | — | 0190-sliders.js |
| setItems | 15513 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15545 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15593 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15594 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15599 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15615 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15619 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15620 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15635 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15664 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15674 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15699 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15760 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15765 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15766 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15768 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15772 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15783 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15794 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15804 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15830 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15848 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15872 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15884 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15893 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15896 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15898 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15906 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15926 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15949 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15957 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15959 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15973 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15999 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16001 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16007 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16022 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16030 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16032 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16052 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16075 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16081 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16088 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16110 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16141 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16147 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16157 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16189 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16209 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16211 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16221 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16239 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16247 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16254 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16271 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16283 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16296 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16298 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16303 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16309 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16310 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16312 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16313 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16320 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16330 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16338 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16390 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16395 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16403 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16418 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16450 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16519 | 65 | — | 0230-area.js |
| syncAreaBox | 16585 | 8 | — | 0230-area.js |
| setAreaOpen | 16595 | 11 | — | 0230-area.js |
| revToggled | 16608 | 11 | — | 0230-area.js |
| revFailed | 16627 | 6 | — | 0230-area.js |
| revLit | 16633 | 1 | — | 0230-area.js |
| revTo3d | 16634 | 25 | — | 0230-area.js |
| revHint | 16661 | 13 | — | 0230-area.js |
| revReady | 16676 | 7 | — | 0230-area.js |
| buildShapes | 16687 | 27 | — | 0230-area.js |
| buildShapes2d | 16714 | 1 | — | 0230-area.js |
| drawShape2d | 16717 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16729 | 23 | — | 0230-area.js |
| areaG | 16752 | 1 | — | 0230-area.js |
| areaTyped | 16756 | 1 | — | 0230-area.js |
| areaPairChanged | 16757 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16829 | 16 | — | 0230-area.js |
| findCrossings | 16849 | 44 | — | 0230-area.js |
| crossingsOver | 16896 | 12 | — | 0230-area.js |
| niceNumber | 16910 | 14 | — | 0230-area.js |
| short | 16924 | 1 | — | 0230-area.js |
| splitRoots | 16926 | 8 | — | 0230-area.js |
| computeArea | 16937 | 12 | — | 0230-area.js |
| areaNotDrawn | 16950 | 10 | — | 0230-area.js |
| areaKey | 16961 | 4 | — | 0230-area.js |
| showAreaMode | 16965 | 7 | — | 0230-area.js |
| setAreaMode | 16972 | 11 | — | 0230-area.js |
| revealArea | 16984 | 9 | — | 0230-area.js |
| computeAreaOnly | 16994 | 95 | — | 0230-area.js |
| seriesY | 17091 | 11 | — | 0230-area.js |
| drawArea | 17102 | 88 | — | 0230-area.js |
| fmtK | 17191 | 5 | — | 0230-area.js |
| revState | 17197 | 4 | — | 0230-area.js |
| revUndoable | 17201 | 12 | — | 0230-area.js |
| revRestore | 17213 | 7 | — | 0230-area.js |
| revOpen | 17221 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17240 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17241 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17243 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17248 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17260 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17263 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17276 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17291 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17340 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17347 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17354 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17365 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17388 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17409 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17423 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17433 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17437 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17492 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17494 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17640 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17667 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17758 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17904 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17936 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17949 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17965 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17966 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17968 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17980 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17993 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18000 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18004 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18015 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18221 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18238 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18404 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18422 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18425 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18449 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18469 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18476 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18501 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18514 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18580 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18693 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18728 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18741 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18771 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18793 | 1 | — | 0260-volume.js |
| shapeTo3d | 18795 | 7 | — | 0260-volume.js |
| buildVolume3d | 18802 | 146 | — | 0260-volume.js |
| volumeAuto | 18950 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18962 | 7 | — | 0260-volume.js |
| drawSphere | 18971 | 26 | — | 0260-volume.js |
| clearVolume | 18998 | 8 | — | 0260-volume.js |
| setVolumeShade | 19008 | 15 | — | 0260-volume.js |
| solidNow | 19031 | 7 | — | 0260-volume.js |
| showSolidValues | 19038 | 17 | — | 0260-volume.js |
| solidRefresh | 19056 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19061 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19068 | 30 | — | 0260-volume.js |
| volumeSetup | 19099 | 10 | — | 0260-volume.js |
| realRegion | 19119 | 10 | — | 0260-volume.js |
| findRealRegion | 19129 | 58 | — | 0260-volume.js |
| signChanges | 19188 | 9 | — | 0260-volume.js |
| polar | 19197 | 1 | — | 0260-volume.js |
| regionExpr | 19200 | 6 | — | 0260-volume.js |
| regionNumeric | 19208 | 10 | — | 0260-volume.js |
| regionDigits | 19219 | 1 | — | 0260-volume.js |
| regionExact | 19225 | 1 | — | 0260-volume.js |
| regionIntegral | 19228 | 8 | — | 0260-volume.js |
| aboutValue | 19237 | 1 | — | 0260-volume.js |
| computeVolume | 19240 | 32 | — | 0260-volume.js |
| encOffer | 19275 | 9 | — | 0260-volume.js |
| computeSurface | 19286 | 71 | — | 0260-volume.js |
| encD | 19380 | 1 | — | 0260-volume.js |
| encGrid | 19382 | 5 | — | 0260-volume.js |
| encParts | 19388 | 22 | — | 0260-volume.js |
| encEdge | 19412 | 14 | — | 0260-volume.js |
| nearSimples | 19427 | 12 | — | 0260-volume.js |
| nearSimple | 19439 | 1 | — | 0260-volume.js |
| shiftSq | 19441 | 1 | — | 0260-volume.js |
| encValues | 19443 | 1 | — | 0260-volume.js |
| encRound | 19445 | 39 | — | 0260-volume.js |
| encRect | 19486 | 33 | — | 0260-volume.js |
| encSum | 19521 | 28 | — | 0260-volume.js |
| encNumeric | 19551 | 6 | — | 0260-volume.js |
| encText | 19558 | 12 | — | 0260-volume.js |
| encExpr | 19572 | 13 | — | 0260-volume.js |
| encIntegral | 19587 | 20 | — | 0260-volume.js |
| encRegion | 19610 | 34 | — | 0260-volume.js |
| computeEnclosed | 19645 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19735 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19736 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19749 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19761 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19782 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19784 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19884 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19957 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19974 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19974 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19976 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19984 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19999 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20007 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20013 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20048 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20058 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20070 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20154 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20160 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20169 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20248 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20250 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20259 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20284 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20315 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20381 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20401 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20414 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20425 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20426 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20432 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20490 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20491 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20491 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20492 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20493 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20494 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20495 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20532 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20546 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20547 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20553 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20577 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20586 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20621 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20628 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20631 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20638 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20656 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20663 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20691 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20698 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20703 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20704 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20894 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20907 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20957 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20965 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20981 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21015 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21033 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21034 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21041 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21047 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21059 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21064 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21079 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21098 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21119 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21169 | 10 | — | 0290-3d-plot-1.js |
| labText | 21180 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21183 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21184 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21195 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21210 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21215 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21234 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21249 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21278 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21280 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21282 | 1 | — | 0290-3d-plot-1.js |
| digits | 21284 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21294 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21298 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21305 | 29 | — | 0290-3d-plot-1.js |
| digText | 21335 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21344 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21346 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21348 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21352 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21364 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21444 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21453 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21469 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21476 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21649 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21676 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21705 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21726 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21738 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21751 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21764 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21822 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21825 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21854 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21932 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21963 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22004 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22049 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22056 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22062 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22071 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22076 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22082 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22083 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22084 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22088 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22089 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22090 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22098 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22150 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22174 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22231 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22261 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22294 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22318 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22325 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22384 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22391 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22602 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22621 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22664 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22667 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22668 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22670 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22674 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22680 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22795 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22844 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22864 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22999 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23012 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23069 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23190 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23355 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23398 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23599 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23620 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23622 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23633 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23652 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23683 | 1 | — | 0310-3d-plot-3.js |
| pp | 23685 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23688 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23695 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23705 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23712 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23750 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23790 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23798 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23805 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23835 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23837 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23844 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23861 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23875 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23950 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24065 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24135 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24164 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24217 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24242 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24301 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24313 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24565 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24569 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25356 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25369 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25390 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25421 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25641 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25642 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25644 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25653 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25654 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25656 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25659 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25660 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25666 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25677 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25678 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25691 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25724 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25738 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25758 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25781 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25805 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25825 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25842 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25847 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25853 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25867 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25868 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25885 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25911 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25922 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25946 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25959 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25986 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26529 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26535 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26537 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26556 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26614 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26618 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26624 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26632 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26645 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26850 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26907 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26910 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26913 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26914 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26915 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26941 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26948 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26960 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26969 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26989 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27012 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27018 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27022 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27041 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27079 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27123 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27157 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27159 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27160 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27166 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27168 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27180 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27193 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27205 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27216 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27235 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27248 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27270 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27277 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27289 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27294 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27339 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27367 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27382 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27430 | 223 | — | 0370-volume-from-measured-values.js |
| showSphere | 27654 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27679 | 14 | — | 0380-user-definitions.js |
| noteNames | 27694 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27713 | 8 | — | 0380-user-definitions.js |
| noArgument | 27722 | 1 | — | 0380-user-definitions.js |
| savedForm | 27724 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27729 | 30 | — | 0380-user-definitions.js |
| renameDef | 27763 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27774 | 5 | — | 0380-user-definitions.js |
| defsNow | 27780 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27786 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27802 | 1 | — | 0380-user-definitions.js |
| openDefs | 27803 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27958 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27966 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27985 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28013 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28023 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28024 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28033 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28044 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28054 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28098 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28119 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28131 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28144 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28157 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28158 | 28 | — | 0400-history-search-selection.js |
| selKey | 28191 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28192 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28216 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28241 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28249 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28278 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28286 | 12 | — | 0400-history-search-selection.js |
| selMore | 28298 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28371 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28376 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28388 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28389 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28405 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28414 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28444 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28458 | 7 | — | 0410-memory-keys.js |
| showMemory | 28465 | 10 | — | 0410-memory-keys.js |
| memOp | 28481 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28500 | 1 | — | 0410-memory-keys.js |
| memRecall | 28509 | 3 | — | 0410-memory-keys.js |
| memAdd | 28514 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28584 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28598 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28615 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28620 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28637 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28647 | 5 | — | 0420-what-is-new.js |
| CARDS | 28654 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28662 | 5 | — | 0420-what-is-new.js |
| closeNews | 28669 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28670 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28714 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28737 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28738 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28741 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28752 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28754 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28783 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28793 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28798 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28807 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28857 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28859 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28875 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28885 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28895 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28903 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28905 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28926 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28948 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28966 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28975 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28992 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28995 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29001 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29010 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29020 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29031 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29056 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29060 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29067 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29088 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29089 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29103 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29109 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29115 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29130 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29234 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29241 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29269 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29275 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29284 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29291 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29298 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29300 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29306 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29311 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29316 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29317 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29318 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29327 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29332 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29343 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29350 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29374 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29377 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29394 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29425 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29432 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29435 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29438 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29442 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29453 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29472 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29694 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29711 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29713 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29721 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29725 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29732 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29741 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29748 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29755 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29778 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29779 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29783 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29795 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29809 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29871 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29904 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29991 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30004 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30041 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30043 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30045 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30048 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30055 | 1 | — | 0440-everyday-calculations.js |
| grown | 30058 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30060 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30139 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30141 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30180 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30187 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30189 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30190 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30192 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30192 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30194 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30196 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30199 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30203 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30203 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30205 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30206 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30207 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30209 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30211 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30224 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30228 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30229 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30233 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30292 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30302 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30312 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30410 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30484 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30533 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30610 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30654 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30664 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30724 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30731 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30733 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30753 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30754 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30755 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30757 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30760 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30761 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30807 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30822 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30826 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30832 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30838 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30885 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30901 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30903 | 5 | — | 0460-statistics-1.js |
| statNum | 30909 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30924 | 5 | — | 0460-statistics-1.js |
| statVal | 30933 | 4 | — | 0460-statistics-1.js |
| statPlain | 30945 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30956 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30968 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30980 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30993 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31000 | 4 | — | 0460-statistics-1.js |
| statMedian | 31010 | 1 | — | 0460-statistics-1.js |
| statSum | 31014 | 5 | — | 0460-statistics-1.js |
| statOne | 31020 | 17 | — | 0460-statistics-1.js |
| allSame | 31040 | 1 | — | 0460-statistics-1.js |
| statLine | 31043 | 17 | — | 0460-statistics-1.js |
| statR2 | 31062 | 10 | — | 0460-statistics-1.js |
| statModels | 31073 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31193 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31207 | 1 | — | 0460-statistics-1.js |
| notePut | 31208 | 1 | — | 0460-statistics-1.js |
| noteSum | 31209 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31210 | 21 | — | 0460-statistics-1.js |
| slipKey | 31259 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31261 | 155 | — | 0460-statistics-1.js |
| importDecode | 31431 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31449 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31470 | 7 | — | 0460-statistics-1.js |
| importParse | 31478 | 33 | — | 0460-statistics-1.js |
| importFailText | 31511 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31524 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31539 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31615 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31639 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31645 | 2 | — | 0460-statistics-1.js |
| noteWord | 31649 | 1 | — | 0460-statistics-1.js |
| noteUses | 31651 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31665 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32354 | 9 | — | 0470-statistics-2.js |
| DISTS | 32364 | 7 | — | 0470-statistics-2.js |
| distCheck | 32373 | 7 | — | 0470-statistics-2.js |
| distPdf | 32381 | 14 | — | 0470-statistics-2.js |
| distMoments | 32416 | 7 | — | 0470-statistics-2.js |
| distRange | 32423 | 8 | — | 0470-statistics-2.js |
| distExpr | 32437 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32454 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32497 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32525 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32541 | 8 | — | 0470-statistics-2.js |
| tickNum | 32549 | 1 | — | 0470-statistics-2.js |
| binStep | 32553 | 10 | — | 0470-statistics-2.js |
| statPoly | 32564 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32585 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32587 | 1 | — | 0470-statistics-2.js |
| statsNow | 32593 | 1 | — | 0470-statistics-2.js |
| statsWith | 32600 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32612 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32635 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32649 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33400 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33406 | 5 | — | 0470-statistics-2.js |
| unitKind | 33421 | 1 | — | 0470-statistics-2.js |
| convUnits | 33424 | 1 | — | 0470-statistics-2.js |
| unitShort | 33426 | 1 | — | 0470-statistics-2.js |
| unitName | 33428 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33430 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33431 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33433 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33435 | 4 | — | 0470-statistics-2.js |
| plainText | 33445 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33447 | 6 | — | 0470-statistics-2.js |
| currencySign | 33454 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33461 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33463 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33466 | 1 | — | 0470-statistics-2.js |
| unitParts | 33468 | 12 | — | 0470-statistics-2.js |
| unitWords | 33481 | 1 | — | 0470-statistics-2.js |
| unitFind | 33483 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33505 | 33 | — | 0470-statistics-2.js |
| openConverter | 33540 | 5 | — | 0470-statistics-2.js |
| convertPane | 33552 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33559 | 253 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34018 | 1 | — | 0480-tools-1.js |
| toolMatches | 34019 | 6 | — | 0480-tools-1.js |
| toolTexts | 34030 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34043 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34052 | 4 | — | 0480-tools-1.js |
| toolMoment | 34061 | 1 | — | 0480-tools-1.js |
| toolCopy | 34062 | 1 | — | 0480-tools-1.js |
| toolKeep | 34063 | 1 | — | 0480-tools-1.js |
| toolMemo | 34065 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34066 | 1 | — | 0480-tools-1.js |
| itApi | 34067 | 8 | — | 0480-tools-1.js |
| loadCAD | 34076 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34082 | 4 | — | 0480-tools-1.js |
| cadApi | 34086 | 12 | — | 0480-tools-1.js |
| openCAD | 34098 | 4 | — | 0480-tools-1.js |
| pickCad | 34104 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34129 | 8 | — | 0480-tools-1.js |
| cadArrived | 34137 | 26 | — | 0480-tools-1.js |
| loadAR | 34164 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34167 | 4 | — | 0480-tools-1.js |
| arApi | 34173 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34180 | 3 | — | 0480-tools-1.js |
| loadTech | 34186 | 4 | — | 0480-tools-1.js |
| jsonOf | 34190 | 1 | — | 0480-tools-1.js |
| techApi | 34191 | 23 | — | 0480-tools-1.js |
| openTech | 34214 | 3 | — | 0480-tools-1.js |
| openToolLine | 34218 | 1 | — | 0480-tools-1.js |
| itKindOf | 34223 | 17 | — | 0480-tools-1.js |
| itWork | 34240 | 4 | — | 0480-tools-1.js |
| itPreview | 34245 | 8 | — | 0480-tools-1.js |
| itCommit | 34254 | 13 | — | 0480-tools-1.js |
| updateItBand | 34270 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34286 | 3 | — | 0480-tools-1.js |
| useTool | 34289 | 11 | — | 0480-tools-1.js |
| toolRow | 34300 | 5 | — | 0480-tools-1.js |
| openTools | 34305 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34371 | 2 | — | 0480-tools-1.js |
| PV | 34374 | 23 | — | 0480-tools-1.js |
| PHYS | 34399 | 146 | — | 0480-tools-1.js |
| sigDigits | 34546 | 8 | — | 0480-tools-1.js |
| sigRound | 34558 | 16 | — | 0480-tools-1.js |
| unitShow | 34575 | 1 | — | 0480-tools-1.js |
| supNum | 34576 | 1 | — | 0480-tools-1.js |
| unitDim | 34579 | 8 | — | 0480-tools-1.js |
| closedExpr | 34590 | 1 | — | 0480-tools-1.js |
| physValue | 34591 | 16 | — | 0480-tools-1.js |
| physParse | 34608 | 6 | — | 0480-tools-1.js |
| physAsk | 34627 | 1 | — | 0480-tools-1.js |
| physGate | 34629 | 21 | — | 0480-tools-1.js |
| physSolve | 34650 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34702 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34899 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34900 | 1 | — | 0480-tools-1.js |
| prRng | 34903 | 5 | — | 0480-tools-1.js |
| prGcd | 34908 | 1 | — | 0480-tools-1.js |
| prQ | 34909 | 1 | — | 0480-tools-1.js |
| prQtext | 34910 | 1 | — | 0480-tools-1.js |
| prPoly | 34913 | 9 | — | 0480-tools-1.js |
| prMake | 34923 | 75 | — | 0480-tools-1.js |
| prSteps | 34999 | 1 | — | 0480-tools-1.js |
| prAsk | 35000 | 6 | — | 0480-tools-1.js |
| prAnswer | 35007 | 8 | — | 0480-tools-1.js |
| prParts | 35016 | 7 | — | 0480-tools-1.js |
| prJudge | 35024 | 23 | — | 0480-tools-1.js |
| prHint | 35048 | 11 | — | 0480-tools-1.js |
| prRedo | 35059 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35060 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35061 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35065 | 2 | — | 0480-tools-1.js |
| prIsIT | 35067 | 1 | — | 0480-tools-1.js |
| prSub | 35068 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35069 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35070 | 76 | — | 0480-tools-1.js |
| prAskIT | 35146 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35172 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35184 | 18 | — | 0480-tools-1.js |
| prHintIT | 35203 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35231 | 32 | — | 0480-tools-1.js |
| itGoName | 35379 | 6 | — | 0490-tools-2.js |
| itGo | 35385 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35390 | 23 | — | 0490-tools-2.js |
| openITIndex | 35413 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35427 | 13 | — | 0490-tools-2.js |
| prPrint | 35440 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35450 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35560 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35644 | 1 | — | 0490-tools-2.js |
| cardOf | 35653 | 1 | — | 0490-tools-2.js |
| levelName | 35654 | 1 | — | 0490-tools-2.js |
| openLearn | 35655 | 30 | — | 0490-tools-2.js |
| cardGraph | 35686 | 37 | — | 0490-tools-2.js |
| cardExample | 35727 | 18 | — | 0490-tools-2.js |
| cardSection | 35745 | 1 | — | 0490-tools-2.js |
| symLearned | 35762 | 1 | — | 0490-tools-2.js |
| symDictInto | 35763 | 25 | — | 0490-tools-2.js |
| symExample | 35792 | 7 | — | 0490-tools-2.js |
| symSlider | 35800 | 28 | — | 0490-tools-2.js |
| openSymCard | 35829 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35856 | 33 | — | 0490-tools-2.js |
| openCard | 35890 | 34 | — | 0490-tools-2.js |
| autoArgs | 35925 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35926 | 27 | — | 0490-tools-2.js |
| keyWhere | 35957 | 8 | — | 0490-tools-2.js |
| howShown | 35965 | 1 | — | 0490-tools-2.js |
| howGo | 35966 | 1 | — | 0490-tools-2.js |
| howRow | 35967 | 9 | — | 0490-tools-2.js |
| cardForLine | 35977 | 24 | — | 0490-tools-2.js |
| cardKeys | 36002 | 1 | — | 0490-tools-2.js |
| cardHow | 36007 | 7 | — | 0490-tools-2.js |
| lsE | 36015 | 1 | — | 0490-tools-2.js |
| lsS | 36016 | 1 | — | 0490-tools-2.js |
| ownText | 36018 | 1 | — | 0490-tools-2.js |
| lessonFill | 36029 | 10 | — | 0490-tools-2.js |
| prHow | 36041 | 1 | — | 0490-tools-2.js |
| unitSheet | 36044 | 10 | — | 0490-tools-2.js |
| newestLine | 36057 | 1 | — | 0490-tools-2.js |
| openToolId | 36058 | 1 | — | 0490-tools-2.js |
| open3dTry | 36059 | 7 | — | 0490-tools-2.js |
| needLine | 36066 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36067 | 36 | — | 0490-tools-2.js |
| openAppCard | 36103 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36122 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36127 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36135 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36147 | 8 | — | 0500-lists.js |
| openLists | 36155 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36179 | 2 | — | 0510-result-actions.js |
| copyActs | 36181 | 1 | — | 0510-result-actions.js |
| valueSheet | 36182 | 6 | — | 0510-result-actions.js |
| resultSheet | 36196 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36209 | 7 | — | 0510-result-actions.js |
| keepResult | 36224 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36234 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36410 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36618 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36660 | 1 | — | 0520-settings.js |
| updateChips | 36661 | 12 | — | 0520-settings.js |
| fitBar | 36681 | 6 | — | 0520-settings.js |
| fitEntry | 36706 | 27 | — | 0520-settings.js |
| fieldInSight | 36735 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36745 | 10 | — | 0520-settings.js |
| precisionOther | 36756 | 6 | — | 0520-settings.js |
| cycle | 36762 | 7 | — | 0520-settings.js |
| quickNow | 36773 | 1 | — | 0520-settings.js |
| quickSheet | 36774 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36796 | 6 | — | 0520-settings.js |
| saveSettings | 36807 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36825 | 5 | — | 0530-about.js |
| shareApp | 36831 | 6 | — | 0530-about.js |
| sendFeedback | 36839 | 9 | — | 0530-about.js |
| openAbout | 36848 | 51 | — | 0530-about.js |
| loadLicenses | 36900 | 10 | — | 0530-about.js |
| openLicenses | 36910 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36939 | 1 | — | 0540-pro.js |
| proPrompt | 36945 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36982 | 5 | — | 0540-pro.js |
| openTerms | 36990 | 1 | — | 0540-pro.js |
| cautionLine | 36996 | 4 | — | 0540-pro.js |
| joinSentences | 37001 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37006 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37018 | 1 | — | 0540-pro.js |
| PRO_LINE | 37020 | 24 | — | 0540-pro.js |
| PRO_INFO | 37045 | 32 | — | 0540-pro.js |
| proFeatures | 37081 | 7 | — | 0540-pro.js |
| proIco | 37111 | 6 | — | 0540-pro.js |
| freeFeatures | 37118 | 6 | — | 0540-pro.js |
| openPro | 37124 | 7 | — | 0540-pro.js |
| proStrip | 37135 | 18 | — | 0540-pro.js |
| fillPro | 37153 | 78 | — | 0540-pro.js |
| buyPro | 37231 | 4 | — | 0540-pro.js |
| restorePro | 37235 | 5 | — | 0540-pro.js |
| proChanged | 37241 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37257 | 30 | — | 0550-export.js |
| plainNumber | 37292 | 4 | — | 0550-export.js |
| clearHistImport | 37304 | 4 | histImport | 0550-export.js |
| importHistory | 37308 | 6 | histImport | 0550-export.js |
| csvContext | 37329 | 6 | — | 0550-export.js |
| readContext | 37335 | 13 | — | 0550-export.js |
| mapSnapshot | 37348 | 1 | — | 0550-export.js |
| fitFormOk | 37353 | 1 | — | 0550-export.js |
| histArith | 37354 | 1 | — | 0550-export.js |
| histValueOk | 37355 | 1 | — | 0550-export.js |
| saysExact | 37358 | 1 | — | 0550-export.js |
| keptValueOk | 37359 | 1 | — | 0550-export.js |
| histDec | 37367 | 1 | — | 0550-export.js |
| histKindCell | 37375 | 1 | — | 0550-export.js |
| histValueCell | 37383 | 1 | — | 0550-export.js |
| histSolFits | 37386 | 9 | — | 0550-export.js |
| histValueFits | 37398 | 21 | — | 0550-export.js |
| histToolFromFile | 37423 | 15 | — | 0550-export.js |
| exprForm | 37442 | 1 | — | 0550-export.js |
| histKeyExpr | 37443 | 1 | — | 0550-export.js |
| histFromComma | 37445 | 7 | — | 0550-export.js |
| histFromFile | 37456 | 6 | — | 0550-export.js |
| histExprFromFile | 37465 | 4 | — | 0550-export.js |
| histMinute | 37471 | 1 | — | 0550-export.js |
| histFileSame | 37484 | 23 | — | 0550-export.js |
| histAnswerKey | 37510 | 6 | — | 0550-export.js |
| histSameLine | 37519 | 2 | — | 0550-export.js |
| renumberRead | 37525 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37540 | 6 | — | 0550-export.js |
| parseHistoryFile | 37547 | 94 | — | 0550-export.js |
| histCsvKey | 37666 | 1 | — | 0550-export.js |
| readHistoryFile | 37675 | 85 | histPinned | 0550-export.js |
| historyFileText | 37764 | 1 | — | 0550-export.js |
| exportHistory | 37767 | 18 | — | 0550-export.js |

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
| saveText | 37912 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 37923 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37961 | 7 | — | 0570-back-pause.js |
| resetKeys | 37972 | 5 | — | 0570-back-pause.js |
| resetSheet | 37977 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38002 | 12 | — | 0570-back-pause.js |
| undoReady | 38016 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38020 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38022 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38025 | 7 | — | 0570-back-pause.js |
| resetAll | 38032 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38062 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38071 | 23 | — | 0570-back-pause.js |
| defsOf | 38094 | 1 | — | 0570-back-pause.js |
| namesGone | 38096 | 10 | — | 0570-back-pause.js |
| putBackLater | 38109 | 7 | — | 0570-back-pause.js |
| lostSheet | 38118 | 10 | — | 0570-back-pause.js |
| resetUndo | 38128 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38189 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38198 | 4 | — | 0570-back-pause.js |
| plainObj | 38202 | 1 | — | 0570-back-pause.js |
| keptInner | 38204 | 1 | — | 0570-back-pause.js |
| nameOk | 38206 | 1 | — | 0570-back-pause.js |
| textOk | 38207 | 1 | — | 0570-back-pause.js |
| defVarOk | 38208 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38209 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38212 | 2 | — | 0570-back-pause.js |
| backupValue | 38215 | 57 | — | 0570-back-pause.js |
| backupCheck | 38275 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38324 | 4 | — | 0570-back-pause.js |
| utf8Size | 38349 | 10 | — | 0570-back-pause.js |
| megabytes | 38359 | 1 | — | 0570-back-pause.js |
| groupedInt | 38360 | 1 | — | 0570-back-pause.js |
| backupOver | 38362 | 35 | — | 0570-back-pause.js |
| backupData | 38398 | 24 | — | 0570-back-pause.js |
| backupExport | 38422 | 31 | — | 0570-back-pause.js |
| backupSaved | 38454 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38468 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38486 | 13 | — | 0570-back-pause.js |
| backupArrived | 38500 | 7 | — | 0570-back-pause.js |
| backupSheet | 38508 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38538 | 1 | — | 0570-back-pause.js |
| defineEach | 38540 | 13 | — | 0570-back-pause.js |
| backupApply | 38553 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38604 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38605 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38638 | 3 | — | 0580-boot.js |
| activeSkin | 38641 | 1 | — | 0580-boot.js |
| skinFace | 38643 | 6 | — | 0580-boot.js |
| openSettingAt | 38650 | 8 | — | 0580-boot.js |
| openThemes | 38659 | 5 | — | 0580-boot.js |
| closeSkinTip | 38669 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38670 | 21 | skinTip | 0580-boot.js |
| tellBars | 38694 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38704 | 7 | — | 0580-boot.js |
| addKeyHint | 38712 | 4 | — | 0580-boot.js |
| syncKeyHints | 38716 | 6 | — | 0580-boot.js |
| fitKeyHints | 38724 | 13 | — | 0580-boot.js |
| applyTheme | 38738 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38769 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38794 | 19 | — | 0580-boot.js |
| chooseLanguage | 38816 | 5 | — | 0580-boot.js |
| langAutoLabel | 38822 | 5 | — | 0580-boot.js |
| langAutoNote | 38827 | 1 | — | 0580-boot.js |
| setLanguage | 38828 | 25 | — | 0580-boot.js |
| boot | 38877 | 29 | — | 0580-boot.js |
| startupMark | 38911 | 8 | — | 0580-boot.js |
| startEngine | 38919 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
